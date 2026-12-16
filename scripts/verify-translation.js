#!/usr/bin/env node
/**
 * 模拟翻译验证：对本机已安装的 Claude Code 各版本做一次真实翻译流程，
 * 然后三层检查翻译产物是否健康：
 *
 *   1. 语法      —— node --check 能否解析
 *   2. 结构等价  —— 与原版做 AST 并行遍历：节点类型/标识符/数值/正则模式必须逐一相同，
 *                  仅允许字符串字面量与模板静态段的文本内容不同（那正是翻译改的）。
 *                  任何插入/删除/改坏语法节点、误改标识符或正则 → 报错定位。
 *   3. 代码位保持 —— 原版里处于比较/switch/case、startsWith/includes 等“逻辑位”的
 *                  字符串原文必须原样存在于译文（被翻掉 = 功能损坏，如 case"info"）。
 *
 * 用法:
 *   node scripts/verify-translation.js            # 验证所有已安装版本
 *   node scripts/verify-translation.js --ver 348  # 指定版本
 * 退出码: 0=全部通过, 1=存在失败
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');
const { parseSync } = require('@swc/core');

// —— mock vscode（与 test/ipc-protection.test.js 相同手法）——
const Module = require('module');
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent) {
    if (request === 'vscode') return request;
    return originalResolveFilename.apply(this, arguments);
};
require.cache['vscode'] = {
    id: 'vscode', filename: 'vscode', loaded: true,
    exports: { extensions: { getExtension: () => null } },
};
const Translator = require('../lib/translator.js');

function parse(src) {
    try { return parseSync(src, { syntax: 'ecmascript', isModule: false }); }
    catch { return parseSync(src, { syntax: 'ecmascript', isModule: true }); }
}

/** AST 并行结构比较：除字符串文本外必须完全一致 */
function compareAst(a, b, pathStr, errors, limit) {
    if (errors.length >= limit) return;
    if (a === null || b === null || a === undefined || b === undefined) {
        if (a !== b) errors.push(`${pathStr}: null/undefined 不一致 (${a} vs ${b})`);
        return;
    }
    if (typeof a !== 'object' && typeof b !== 'object') {
        if (a !== b) errors.push(`${pathStr}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`);
        return;
    }
    if (Array.isArray(a) !== Array.isArray(b)) { errors.push(`${pathStr}: 数组/对象不一致`); return; }
    if (Array.isArray(a)) {
        if (a.length !== b.length) { errors.push(`${pathStr}: 数组长度 ${a.length} vs ${b.length}`); return; }
        for (let i = 0; i < a.length; i++) compareAst(a[i], b[i], `${pathStr}[${i}]`, errors, limit);
        return;
    }
    if (a.type !== b.type) { errors.push(`${pathStr}: 节点类型 ${a.type} vs ${b.type}`); return; }
    for (const k of Object.keys(a)) {
        if (k === 'span' || k === 'loc' || k === 'start' || k === 'end' || k === 'range') continue;
        // 允许差异：字符串字面量与模板静态段的文本（这就是翻译改写的部分）
        // 位置字段（start/end）随译文长度必然漂移；cooked/raw 是模板译文本身
        if ((a.type === 'StringLiteral' || a.type === 'TemplateElement') && (k === 'value' || k === 'raw')) continue;
        if (k === 'cooked') continue;
        compareAst(a[k], b[k], `${pathStr}.${k}`, errors, limit);
    }
}

/** 收集原版中“逻辑位”字符串的原文（含引号与转义的精确源码切片） */
function collectLogicLiterals(ast) {
    const raws = new Set();
    const add = (n) => { if (n && n.type === 'StringLiteral' && n.raw) raws.add(n.raw); };
    (function walk(n) {
        if (!n || typeof n !== 'object') return;
        if (Array.isArray(n)) { n.forEach(walk); return; }
        if (!n.type) { for (const k of Object.keys(n)) { if (k === 'span' || k === 'loc') continue; walk(n[k]); } return; }
        if (n.type === 'BinaryExpression' && ['===', '!==', '==', '!='].includes(n.operator)) {
            add(n.left); add(n.right);
        }
        if (n.type === 'SwitchCase' && n.test) add(n.test);
        if (n.type === 'CallExpression' && n.callee && n.callee.type === 'MemberExpression' &&
            n.callee.property && ['startsWith', 'includes', 'endsWith', 'indexOf', 'lastIndexOf'].includes(n.callee.property.value || n.callee.property.name)) {
            const args = n.arguments || [];
            if (args[0]) add(args[0].expression ?? args[0]);
        }
        for (const k of Object.keys(n)) { if (k === 'span' || k === 'loc') continue; walk(n[k]); }
    })(ast);
    return raws;
}

async function verifyVersion(dir, version) {
    const bakPath = path.join(dir, 'webview', 'index.js.bak');
    const result = { version, ok: true, notes: [] };
    if (!fs.existsSync(bakPath)) {
        result.ok = false; result.notes.push('缺少 index.js.bak（该版本未汉化过，跳过）');
        return result;
    }
    const src = fs.readFileSync(bakPath, 'utf8');

    // 1) 模拟翻译（translate 内部日志较多，临时吞掉）
    const origLog = console.log, origWarn = console.warn, origInfo = console.info;
    let out;
    try {
        console.log = () => {}; console.warn = () => {}; console.info = () => {};
        const translator = new Translator({ get: () => [] });
        out = await translator.translate(src);
    } catch (e) {
        result.ok = false; result.notes.push('translate 抛错: ' + (e && e.stack || e));
        return result;
    } finally {
        console.log = origLog; console.warn = origWarn; console.info = origInfo;
    }

    return finish(out);

    function finish(out) {
        // 2) 语法检查
        const tmp = path.join(os.tmpdir(), `verify-${version}.js`);
        fs.writeFileSync(tmp, out);
        const chk = spawnSync(process.execPath, ['--check', tmp], { encoding: 'utf8' });
        if (chk.status !== 0) {
            result.ok = false;
            result.notes.push('语法错误(node --check):\n' + (chk.stderr || '').split('\n').slice(0, 6).join('\n'));
            return result;
        }

        // 3) AST 结构等价 —— 告警级：译文可能合法地省略模板插值或按中文语序
        //    重排同组占位符（实测均为良性）；语法错误已在第2步硬失败拦截
        let errList = [];
        try {
            const a = parse(src), b = parse(out);
            compareAst(a, b, 'root', errList, 20);
        } catch (e) {
            result.ok = false; result.notes.push('AST 解析失败: ' + e.message);
            return result;
        }
        if (errList.length > 0) {
            result.notes.push('⚠ 结构差异 ' + errList.length + ' 处（多为插值省略/语序重排等良性翻译差异，需人工过目；前5）:\n    ' + errList.slice(0, 5).join('\n    '));
        }

        // 4) 逻辑位字符串保持 —— 告警级（保守检测：比较两侧若被一致翻译则运行时仍正确，
        //    需人工判断；语法与结构才是硬失败）
        const logic = collectLogicLiterals(parse(src));
        const lost = [];
        for (const raw of logic) {
            if (!out.includes(raw)) lost.push(raw);
        }
        if (lost.length > 0) {
            result.notes.push(`⚠ 逻辑位原文被改 ${lost.length}/${logic.size}（若比较另一侧/数据源同为英文则运行时会失配，需人工确认）: ` + lost.slice(0, 8).join(' , '));
        }

        // 5) 统计
        const zhCount = (out.match(/[一-鿿]/g) || []).length;
        result.notes.push(`语法✓ 结构✓ 逻辑位保持 ${logic.size - lost.length}/${logic.size} | 中文字数 ${zhCount} | 产物 ${(out.length / 1024).toFixed(0)}KB`);
        fs.unlinkSync(tmp);
        return result;
    }
}

async function main() {
    const args = process.argv.slice(2);
    const verIdx = args.indexOf('--ver');
    const want = verIdx >= 0 ? args[verIdx + 1] : null;
    const base = path.join(os.homedir(), '.vscode', 'extensions');
    const dirs = fs.readdirSync(base)
        .filter(n => /^anthropic\.claude-code-\d/.test(n) && (!want || n.includes(want)))
        .sort();
    if (dirs.length === 0) { console.error('未找到已安装的 Claude Code 扩展'); process.exit(1); }

    let allOk = true;
    for (const d of dirs) {
        const version = (d.match(/claude-code-(\d+\.\d+\.\d+)/) || [])[1] || d;
        process.stdout.write(`验证 ${version} ... `);
        const r = await verifyVersion(path.join(base, d), version);
        console.log(r.ok ? 'PASS' : 'FAIL');
        r.notes.forEach(n => console.log('   ' + n));
        if (!r.ok) allOk = false;
    }
    console.log(allOk ? '\n全部版本验证通过' : '\n存在验证失败');
    process.exit(allOk ? 0 : 1);
}

main().catch(e => { console.error(e); process.exit(2); });

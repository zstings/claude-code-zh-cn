#!/usr/bin/env node
/**
 * AST 版字符串提取器（全新实现，基于 @swc/core，不依赖旧规则）
 *
 * 扫描全部基于 AST 进行，不使用正则启发式扫描：
 *   1. 语义上下文判定代替英文句子启发式——只有确认是"显示文案"位置的字符串才入选：
 *      - UI 属性值：label: / title: / children: / placeholder: 等
 *      - UI 函数参数：showNotification(...) 等
 *      - 比较（=== / case）、对象 key、成员属性、IPC 消息字段（sendRequest/postMessage）一律排除
 *   2. 动态字符串自动生成正则规则（本项目此前完全依赖人工归纳）：
 *      - 模板字面量 `Run ${x} in terminal`  → `Run ([\w$…]+) in terminal`
 *      - '+' 拼接链  "msg "+n+" end"        → "msg "\+([\w$…]+)\+" end"
 *      - 数组混合元素 children:["a",x,"b"]  → "a",([^,\[\]]+),"b"
 *      捕获组按占位符表达式形态自动选择匹配器，并对每条候选做编译与实测命中校验。
 *   3. 输出全新目录草稿（chinese 留空，供人工/LLM 填写），格式与现有 translator 兼容。
 *
 * 已知实现细节：
 *   - SWC span 是 UTF-8 字节偏移，脚本内做了字节→字符映射（bundle 含 emoji 时必须）
 *   - 逗号拼接的通用匹配器较保守，复杂表达式会让候选命中数为 0——这些进入"需人工"清单
 *
 * 用法：
 *   node scripts/extract-ast.js                # 自动定位本机最新版 bundle（已汉化时自动改用 .bak）
 *   node scripts/extract-ast.js --file <path>  # 指定文件
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { parseSync } = require('@swc/core');

// ---------- CLI ----------

function parseArgs(argv) {
    const args = {
        file: null,
        extDirs: [
            path.join(os.homedir(), '.vscode', 'extensions'),
            path.join(os.homedir(), '.vscode-insiders', 'extensions'),
        ],
        outDir: path.join(__dirname, 'out'),
        catalog: path.join(__dirname, '..', 'translations', 'built-in.js'),
        retentionDays: 30,
        noMerge: false,
    };
    for (let i = 2; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--file') args.file = argv[++i];
        else if (a === '--ext-dir') args.extDirs.push(argv[++i]);
        else if (a === '--out-dir') args.outDir = argv[++i];
        else if (a === '--catalog') args.catalog = argv[++i];
        else if (a === '--retention-days') args.retentionDays = parseInt(argv[++i], 10) || 30;
        else if (a === '--no-merge') args.noMerge = true;
        else if (a === '--help' || a === '-h') {
            console.log(fs.readFileSync(__filename, 'utf8').split('/**')[1].split('*/')[0]);
            process.exit(0);
        }
    }
    return args;
}

function discoverBundles(extDirs) {
    const found = [];
    for (const dir of extDirs) {
        if (!fs.existsSync(dir)) continue;
        for (const name of fs.readdirSync(dir)) {
            if (!name.toLowerCase().startsWith('anthropic.claude-code-')) continue;
            const bundle = path.join(dir, name, 'webview', 'index.js');
            if (!fs.existsSync(bundle)) continue;
            const m = name.match(/-(\d+\.\d+\.\d+)-/);
            found.push({ path: bundle, version: m ? m[1] : '0.0.0' });
        }
    }
    found.sort((a, b) => {
        const pa = a.version.split('.').map(Number);
        const pb = b.version.split('.').map(Number);
        for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pb[i] - pa[i];
        return 0;
    });
    return found;
}

// ---------- 字节偏移 → 字符索引映射（SWC span 是 UTF-8 字节偏移） ----------

function buildByteMap(src) {
    const byteStart = new Int32Array(src.length + 1);
    let i = 0;
    let b = 0;
    while (i < src.length) {
        byteStart[i] = b;
        const cp = src.codePointAt(i);
        b += cp > 0xffff ? 4 : cp > 0x7ff ? 3 : cp > 0x7f ? 2 : 1;
        i += cp > 0xffff ? 2 : 1;
    }
    byteStart[i] = b;
    return byteStart;
}

function byteToChar(byteStart, byte) {
    // 二分找最大的 i 使 byteStart[i] <= byte（span 落点均在字符边界上）
    let lo = 0;
    let hi = byteStart.length - 1;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (byteStart[mid] <= byte) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

// ---------- 常量 ----------

/** UI 显示属性：这些 key 的"值位置"上的字符串视为文案 */
const UI_PROPS = new Set([
    'label', 'title', 'subtitle', 'description', 'placeholder', 'text',
    'heading', 'tooltip', 'children', 'message', 'detail', 'summary',
    'header', 'hint', 'emptyText', 'confirmation', 'aria-label',
]);

/** UI 函数：参数位置上的字符串视为文案 */
const UI_CALLS = new Set([
    'showNotification', 'showToast', 'showInformationMessage',
    'showWarningMessage', 'showErrorMessage', 'confirm', 'prompt', 'alert',
]);

/** IPC 函数：其参数子树中的字符串一律是协议值，绝不翻译 */
const IPC_CALLS = new Set(['sendRequest', 'postMessage']);

/** 结构性属性：id/class 等纯标识用途，值永远不是文案，整棵子树直接跳过 */
const CODE_PROPS = new Set([
    'id', 'class', 'className', 'key', 'ref', 'style',
    'testId', 'testid', 'data-testid', 'data-test-id',
]);

/** 比较运算符：两侧的字符串是逻辑值，不翻译 */
const CMP_OPS = new Set(['==', '===', '!=', '!==', '<', '>', '<=', '>=', 'in', 'instanceof']);

const escRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * 动态候选的静态段中必须存在"有效文案"：
 * 至少一段含 ≥2 个连续字母，且拼起来不像 URL/路径/纯符号——
 * 否则 `${a}${b}`、`\`${u}/${v}\`` 这类纯代码模板会以超高命中数刷榜。
 */
function hasMeaningfulStatic(texts) {
    const joined = texts.filter(Boolean).join('');
    if (!/[A-Za-z]{2}/.test(joined)) return false;
    if (/[:/\\]/.test(joined) && !/[A-Za-z]{3}\s/.test(joined)) return false; // 路径/URL 形态
    if (/^(?:https?:|www\.|\/|\.\/|file:|data:)/i.test(joined)) return false;
    return true;
}

// ---------- 噪声值排除（对所有候选生效，含显示锚点命中的） ----------
// 噪声形态与跳过类别的判定规则在 scripts/noise-rules.js，
// 与 check-residual.js（残留扫描）共享同一份定义（单一事实来源）。

const { isNoiseText, isSkipCategory } = require('./noise-rules');

// ---------- 语序风险分级 ----------
//
// 不是每条动态正则都有语序问题。按可静态计算的信号分三档：
//   low    🟢 占位符(有效位置)在句尾、无介词信号 → 线性替换即可直译，零人工
//   medium 🟡 单个句中占位符、无介词信号     → LLM 直译 + 抽样人审
//   high   🔴 ≥2 占位符 / 静态段含介词连词 / 复数三元 → 语序必须人工定
// 例："allow $1 for $2" 中文是"允许 $2 使用 $1"，介词短语导致顺序颠倒。

const PREP_RE = /\b(?:for|to|with|of|from|between|and|or|on|in|by|vs|at|into)\b/i;

function classifyRisk(segments) {
    // 空白静态段（模板以 ${x} 结尾时很常见）不参与位置判断
    const meaningful = segments.filter(
        (s) => s.type === 'ph' || (s.type === 'static' && s.text && s.text.trim())
    );
    const phCount = meaningful.filter((s) => s.type === 'ph').length;
    if (phCount === 0) return null;

    const reasons = [];
    if (phCount >= 2) reasons.push(`多占位符(${phCount})`);
    if (meaningful.some((s) => s.type === 'ph' && s.expr === 'ConditionalExpression')) {
        reasons.push('复数三元');
    }
    if (meaningful.some((s) => s.type === 'static' && PREP_RE.test(s.text))) {
        reasons.push('静态段含介词/连词');
    }
    if (reasons.length > 0) return { risk: 'high', riskReason: reasons.join('+') };

    const isTail = meaningful[meaningful.length - 1].type === 'ph';
    return isTail
        ? { risk: 'low', riskReason: '尾部占位符,线性替换' }
        : { risk: 'medium', riskReason: '句中占位符' };
}

// ---------- 文案形态判定（用于中性位置的兜底过滤） ----------

function isProseLike(t) {
    if (typeof t !== 'string') return false;
    const s = t.trim();
    if (s.length < 2 || s.length > 300) return false;
    if (!/[A-Za-z]/.test(s)) return false;
    if (/^[a-z0-9_$\-./\\:]+$/i.test(s)) return false; // 标识符/路径形态
    const first = s.match(/[A-Za-z]/);
    return first && (first[0] === first[0].toUpperCase() || /^[A-Z][a-z]{1,20}$/.test(s));
}

// ---------- 主提取逻辑 ----------

class Extractor {
    constructor(source) {
        this.src = source;
        this.byteStart = buildByteMap(source);
        this.codeNodes = new Set(); // 逻辑上下文中的节点（不翻译）
        this.captured = new Set(); // 已被某条候选收编的顶层节点（避免重复）
        this.static = []; // { original, value, context }
        this.dynamic = []; // { regex, flags, hits, segments, context, span, excerpt }
        this.markCode = (n) => this.codeNodes.add(n);
    }

    toChar(span) {
        return {
            start: byteToChar(this.byteStart, span.start),
            end: byteToChar(this.byteStart, span.end),
        };
    }

    excerpt(span, pad = 60) {
        const { start, end } = this.toChar(span);
        return this.src.slice(Math.max(0, start - pad), Math.min(this.src.length, end + pad));
    }

    /** 子树全部标记为代码（IPC 参数） */
    markSubtreeCode(node) {
        const stack = [node];
        while (stack.length) {
            const n = stack.pop();
            if (!n || typeof n !== 'object' || !n.type) continue;
            this.markCode(n);
            for (const k of Object.keys(n)) {
                if (k === 'span') continue;
                const v = n[k];
                if (Array.isArray(v)) stack.push(...v);
                else if (v && typeof v === 'object') stack.push(v);
            }
        }
    }

    calleeName(callee) {
        if (!callee) return '';
        if (callee.type === 'Identifier') return callee.value || callee.name || '';
        if (callee.type === 'MemberExpression' && callee.property) {
            return callee.property.value || callee.property.name || '';
        }
        return '';
    }

    /**
     * 第一遍：标记代码上下文节点，收集显示上下文锚点
     */
    walk(node, parent, ctx) {
        if (!node || typeof node !== 'object' || !node.type) return;

        switch (node.type) {
            case 'KeyValueProperty': {
                // key 位置是代码；value 若挂在 UI 属性下则继承显示上下文
                this.markCode(node.key);
                const keyName = node.key && (node.key.value ?? node.key.name);
                if (CODE_PROPS.has(keyName)) {
                    // id/class 等结构性属性：值整棵子树跳过，永不作为文案候选
                    this.markSubtreeCode(node.value);
                    return;
                }
                const childCtx = UI_PROPS.has(keyName) ? { display: true, prop: keyName } : ctx;
                this.walk(node.key, node, { code: true });
                this.walk(node.value, node, childCtx);
                return;
            }
            case 'MemberExpression': {
                this.markCode(node.property);
                this.walk(node.object, node, { code: true });
                this.walk(node.property, node, { code: true });
                return;
            }
            case 'BinaryExpression': {
                if (CMP_OPS.has(node.operator)) {
                    // 比较两侧都是逻辑值
                    this.walk(node.left, node, { code: true });
                    this.walk(node.right, node, { code: true });
                } else if (node.operator === '+') {
                    // 拼接链：仅当自身是链顶时整体处理，内部不再下钻
                    if (parent && parent.type === 'BinaryExpression' && parent.operator === '+') return;
                    this.handleConcatChain(node, ctx);
                } else {
                    this.walk(node.left, node, ctx);
                    this.walk(node.right, node, ctx);
                }
                return;
            }
            case 'CallExpression': {
                this.markCode(node.callee);
                const name = this.calleeName(node.callee);
                if (IPC_CALLS.has(name)) {
                    // IPC 参数子树整体标记为代码
                    for (const a of node.arguments || []) {
                        this.markSubtreeCode(a.expression ?? a);
                    }
                    return;
                }
                const argCtx = UI_CALLS.has(name)
                    ? { display: true, prop: name }
                    : ctx;
                for (const a of node.arguments || []) {
                    this.walk(a.expression ?? a, node, argCtx);
                }
                return;
            }
            case 'AssignmentExpression': {
                this.markCode(node.left);
                this.walk(node.left, node, { code: true });
                this.walk(node.right, node, ctx);
                return;
            }
            case 'VariableDeclarator': {
                this.markCode(node.id);
                this.walk(node.id, node, { code: true });
                this.walk(node.init, node, ctx);
                return;
            }
            case 'SwitchCase': {
                if (node.test) {
                    this.markCode(node.test);
                    this.walk(node.test, node, { code: true });
                }
                for (const s of node.consequent || []) this.walk(s, node, ctx);
                return;
            }
            case 'ArrayExpression': {
                // children:[图标, "文案", x, "文案2"] —— 混合数组整体作为动态候选
                if (ctx.display) {
                    this.handleMixedArray(node, ctx);
                    return;
                }
                for (const el of node.elements || []) {
                    if (el) this.walk(el.expression ?? el, node, ctx);
                }
                return;
            }
            case 'TemplateLiteral': {
                if (ctx.code) return;
                this.handleTemplate(node, ctx);
                return;
            }
            case 'StringLiteral': {
                if (ctx.code) return;
                this.handleString(node, ctx);
                return;
            }
        }

        // 通用下钻
        for (const k of Object.keys(node)) {
            if (k === 'span') continue;
            const v = node[k];
            if (Array.isArray(v)) {
                for (const item of v) this.walk(item, node, ctx);
            } else if (v && typeof v === 'object') {
                this.walk(v, node, ctx);
            }
        }
    }

    // ---- 静态字符串 ----

    handleString(node, ctx) {
        if (this.captured.has(node)) return;
        this.captured.add(node);
        const value = node.value;
        if (isNoiseText(value) || isSkipCategory(value)) return;
        const context = ctx.display ? `prop:${ctx.prop}` : isProseLike(value) ? 'neutral' : null;
        if (!context) return;
        this.static.push({
            original: node.raw, // 原始字节（含引号和转义），与现有 translator 的替换形态一致
            value,
            chinese: '',
            context,
            span: [node.span.start, node.span.end],
        });
    }

    // ---- 模板字面量 → 正则候选 ----

    handleTemplate(node, ctx) {
        const quasis = node.quasis || [];
        const exprs = node.expressions || [];
        if (this.captured.has(node)) return;
        this.captured.add(node);
        if (exprs.length === 0) {
            // 无占位符，按静态处理
            const value = quasis.map((q) => q.cooked).join('');
            if (isNoiseText(value) || isSkipCategory(value)) return;
            const context = ctx.display ? `prop:${ctx.prop}` : isProseLike(value) ? 'neutral' : null;
            if (!context) return;
            this.static.push({ original: '`' + quasis.map((q) => q.raw).join('') + '`', value, chinese: '', context, span: [node.span.start, node.span.end] });
            return;
        }
        // 有占位符且首段是文案形态才生成（避免 `a${b}c` 这类纯代码模板）
        const firstText = (quasis.find((q) => q.cooked && q.cooked.trim()) || {}).cooked || '';
        const isDisplay = ctx.display || isProseLike(firstText);
        if (!isDisplay) return;
        if (!hasMeaningfulStatic(quasis.map((q) => q.cooked))) return;

        const segs = [];
        let pattern = '`';
        for (let i = 0; i < quasis.length; i++) {
            pattern += escRegex(quasis[i].raw);
            segs.push({ type: 'static', text: quasis[i].cooked });
            if (i < exprs.length) {
                pattern += this.matcherFor(exprs[i]);
                segs.push({ type: 'ph', expr: exprs[i].type });
            }
        }
        pattern += '`';
        this.addDynamic(pattern, segs, ctx, node.span);
    }

    // ---- '+' 拼接链 → 正则候选 ----

    handleConcatChain(top, ctx) {
        // 展平 + 链
        const parts = [];
        (function flatten(n) {
            if (n.type === 'BinaryExpression' && n.operator === '+') {
                flatten(n.left);
                flatten(n.right);
            } else {
                parts.push(n);
            }
        })(top);

        if (this.captured.has(top)) return;
        this.captured.add(top);
        // 下钻其余非字符串部分（防止内部还有漏网节点）
        for (const p of parts) {
            if (p.type !== 'StringLiteral') this.walk(p, top, ctx);
        }

        const strParts = parts.filter((p) => p.type === 'StringLiteral');
        const dynParts = parts.filter((p) => p.type !== 'StringLiteral');
        if (strParts.length < 2 || dynParts.length === 0) return;
        const firstText = strParts.map((p) => p.value).join(' ');
        if (!(ctx.display || isProseLike(firstText))) return;
        if (!hasMeaningfulStatic(strParts.map((p) => p.value))) return;

        const segs = [];
        let pattern = '';
        parts.forEach((p, i) => {
            if (i > 0) pattern += '\\+'; // 源码中操作符是 +（字节层面连接）
            if (p.type === 'StringLiteral') {
                pattern += escRegex(p.raw);
                segs.push({ type: 'static', text: p.value });
            } else {
                pattern += this.matcherFor(p);
                segs.push({ type: 'ph', expr: p.type });
            }
        });
        this.addDynamic(pattern, segs, ctx, top.span);
    }

    // ---- 混合数组 children:["a", x, "b"] → 正则候选 ----

    handleMixedArray(node, ctx) {
        const els = (node.elements || []).map((e) => e && (e.expression ?? e)).filter(Boolean);
        if (this.captured.has(node)) return;
        const strEls = els.filter((e) => e.type === 'StringLiteral');
        const dynEls = els.filter((e) => e.type !== 'StringLiteral');
        if (strEls.length === 0) return;
        if (dynEls.length === 0) {
            // 纯字符串数组：逐个按静态处理
            for (const e of strEls) this.handleString(e, ctx);
            return;
        }
        this.captured.add(node);
        const firstText = strEls.map((e) => e.value).join(' ');
        if (!(ctx.display || isProseLike(firstText))) return;
        if (!hasMeaningfulStatic(strEls.map((e) => e.value))) return;

        const segs = [];
        let pattern = '';
        els.forEach((e, i) => {
            if (i > 0) pattern += ',';
            if (e.type === 'StringLiteral') {
                pattern += escRegex(e.raw);
                segs.push({ type: 'static', text: e.value });
            } else {
                // 数组元素间用逗号分隔，捕获组排除逗号与右括号
                pattern += '([^,\\]\\[]+)';
                segs.push({ type: 'ph', expr: e.type });
            }
        });
        this.addDynamic(pattern, segs, ctx, node.span);
    }

    // ---- 占位符匹配器：按表达式形态选择 ----

    matcherFor(expr) {
        if (!expr) return '([^,"\'`]{1,60}?)';
        if (expr.type === 'Identifier') return '([\\w$][\\w$\\[\\].]*)';
        if (expr.type === 'MemberExpression') {
            // 简单成员链 a.b.c → 同标识符匹配器；含调用则保守
            let ok = true;
            let n = expr;
            while (n) {
                if (n.type === 'MemberExpression') n = n.object;
                else if (n.type === 'Identifier') { n = null; }
                else { ok = false; break; }
            }
            return ok ? '([\\w$][\\w$\\[\\].]*)' : '([^,"\'`]{1,60}?)';
        }
        if (expr.type === 'UnaryExpression' || expr.type === 'UpdateExpression') return '(\\d+)';
        return '([^,"\'`]{1,60}?)'; // 保守通配
    }

    // ---- 登记动态候选 + 校验 ----

    addDynamic(pattern, segments, ctx, span) {
        let hits = 0;
        let compileOk = true;
        try {
            const re = new RegExp(pattern, 'g');
            let m;
            while ((m = re.exec(this.src)) !== null) {
                hits++;
                if (m.index === re.lastIndex) re.lastIndex++; // 防空匹配死循环
                if (hits >= 2000) break;
            }
        } catch (e) {
            compileOk = false;
        }
        const riskInfo = classifyRisk(segments);
        this.dynamic.push({
            regex: pattern,
            flags: 'g',
            hits,
            compileOk,
            segments,
            risk: riskInfo ? riskInfo.risk : null,
            riskReason: riskInfo ? riskInfo.riskReason : undefined,
            chinese: '', // 待人工/LLM 填写（含 $1、$2 捕获组引用）
            context: ctx.display ? `prop:${ctx.prop}` : 'neutral',
            span: [span.start, span.end],
            excerpt: this.excerpt(span, 60),
        });
    }

    /** 第二遍：中性兜底——未被锚点收编、又不像代码的散串 */
    neutralPass(root) {
        const walk = (node, insideCaptured) => {
            if (!node || typeof node !== 'object' || !node.type) return;
            if (this.codeNodes.has(node)) return;
            if (!insideCaptured && this.captured.has(node)) insideCaptured = true;
            if (!insideCaptured) {
                if (node.type === 'StringLiteral') {
                    if (isProseLike(node.value)) this.handleString(node, { display: false });
                } else if (node.type === 'TemplateLiteral' && (node.expressions || []).length > 0) {
                    this.handleTemplate(node, { display: false });
                    return; // 模板整体收编，不再下钻
                }
            }
            for (const k of Object.keys(node)) {
                if (k === 'span') continue;
                const v = node[k];
                if (Array.isArray(v)) for (const item of v) walk(item, insideCaptured);
                else if (v && typeof v === 'object') walk(v, insideCaptured);
            }
        };
        walk(root, false);
    }
}

// ---------- 目录合并与 JS 渲染 ----------
//
// 设计要点：
//   1. 生命周期状态（deprecatedSince / expiresAt / missedIn）存放在规则数据本身，
//      注释只是渲染时的投影——重新生成不会丢失状态（纯注释会被冲掉）。
//   2. 未命中 ≠ 删除：标记保留期（默认 30 天），到期才移除。
//      旧版本 Claude Code 用户的界面里可能仍有这些原文，立刻删会导致漏翻。
//   3. 复活机制：保留期内原文重新出现 → 自动清掉 deprecated 字段回到生效区。

function todayStr(offsetDays = 0) {
    return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
}

/** 加载现有目录（JS 模块，由本脚本生成并随仓库维护） */
function stripQuotes(s) {
    return s.length >= 2 && (['"', "'", '`'].includes(s[0]) && s[0] === s[s.length - 1])
        ? s.slice(1, -1)
        : s;
}

/** ${xxx} 归一化：minifier 每版都改变量名，比对前统一成 ${}（与 check-residual 同规则） */
function normalizePlaceholders(s) {
    return s.replace(/\$\{[^{}]*\}/g, '${}');
}

function loadExistingCatalog(catalogPath) {
    if (fs.existsSync(catalogPath)) {
        const absPath = path.resolve(catalogPath);
        delete require.cache[absPath];
        const cat = require(absPath);
        console.log(`已加载现有目录: ${catalogPath}（${cat.translations.length} 条）`);
        return cat;
    }
    console.log('无现有目录，从头开始');
    return { version: '1.0.0', description: '', updatedAt: todayStr(), translations: [] };
}

/** 规则原文是否在 bundle 中命中（文本用 includes，正则用 test） */
function ruleHitsIn(rule, src) {
    if (rule.regex) {
        try {
            return new RegExp(rule.original, (rule.flags || 'g').replace(/g/g, '')).test(src);
        } catch (e) {
            return false; // 规则本身写错，交由过期机制淘汰
        }
    }
    return src.includes(rule.original);
}

/**
 * 目录合并：
 * @returns {active, deprecated, drafts, expired} 四个分组
 */
function mergeCatalog(existing, staticList, dynList, src, retentionDays, bundleVersion) {
    const active = [];
    const deprecated = [];
    const drafts = [];
    const expired = [];
    const knownOriginals = new Set();

    for (const rule of existing.translations || []) {
        if (!rule.original) continue;
        knownOriginals.add(rule.original);

        // 未翻译草稿：留在草稿区（人工填了 chinese 后自然升级为生效/保留期规则）
        if (!rule.chinese) {
            drafts.push(rule);
            continue;
        }

        if (ruleHitsIn(rule, src)) {
            // 命中：清掉可能残留的 deprecated 字段（复活）
            const { deprecatedSince, expiresAt, missedIn, ...rest } = rule;
            active.push(rest);
        } else if (rule.deprecatedSince && rule.expiresAt && rule.expiresAt <= todayStr()) {
            expired.push(rule); // 保留期届满，移除
        } else if (rule.deprecatedSince) {
            deprecated.push(rule); // 保留期内
        } else {
            // 首次未命中：进入保留期
            deprecated.push({
                ...rule,
                deprecatedSince: todayStr(),
                expiresAt: todayStr(retentionDays),
                missedIn: bundleVersion,
            });
        }
    }

    return { active, deprecated, drafts, expired, knownOriginals };
}

/** 单条规则渲染：注释行 + JSON 数据行 */
function renderRule(rule, comments) {
    const lines = comments.map((c) => `        // ${c}`);
    lines.push(`        ${JSON.stringify(rule)},`);
    return lines;
}

/** 渲染整个 built-in.js（注释是数据的投影） */
function renderCatalog({ existing, active, deprecated, drafts, scanIgnore, version, bundleVersion }) {
    const total = active.length + deprecated.length + drafts.length;
    const L = [];
    L.push(`/*!`);
    L.push(` * Claude Code 内置汉化规则`);
    L.push(` * 本文件由 scripts/extract-ast.js 于 ${todayStr()} 自动生成，可整体重新生成；`);
    L.push(` * 但 chinese 字段的人工填写会被保留，请放心编辑翻译内容。`);
    L.push(` *`);
    L.push(` * 提取来源: Claude Code ${bundleVersion} webview/index.js（AST 语义锚点提取）`);
    L.push(` * 目录版本: ${version}    规则总数: ${total}    刻意不翻(scanIgnore): ${scanIgnore.length}`);
    L.push(` *   生效: ${active.length}    保留期(未命中): ${deprecated.length}    待翻译: ${drafts.length}`);
    L.push(` *`);
    L.push(` * 生命周期说明：`);
    L.push(` *   - 规则在扫描中未命中时进入"保留期"（默认 30 天），注释中标注标记日期与到期日期；`);
    L.push(` *     到期自动移除并写入 scripts/out/expired.json 审计清单。`);
    L.push(` *   - 保留期内旧版本 Claude Code 仍可命中这些规则，不会因升级汉化包而漏翻。`);
    L.push(` *   - 若原文在到期前重新出现，规则自动回到"生效"区。`);
    L.push(` *   - scanIgnore 为判读过决定不翻的条目（标识符/键码/模型指令/库错误等），`);
    L.push(` *     残留扫描会过滤它们；日后要翻译某条，直接在 translations 添加规则即可。`);
    L.push(` */`);
    L.push(`module.exports = {`);
    L.push(`    version: ${JSON.stringify(version)},`);
    L.push(`    description: ${JSON.stringify(existing.description || '')},`);
    L.push(`    updatedAt: ${JSON.stringify(todayStr())},`);
    L.push(`    scanIgnore: [`);
    for (const s of scanIgnore) L.push(`        ${JSON.stringify(s)},`);
    L.push(`    ],`);
    L.push(`    translations: [`);

    L.push(`        // ================= 生效规则（${active.length} 条） =================`);
    for (const r of active) L.push(...renderRule(r, []));

    if (deprecated.length) {
        L.push('');
        L.push(`        // ================= 保留期（${deprecated.length} 条，未命中，到期自动移除） =================`);
        for (const r of deprecated) {
            L.push(...renderRule(r, [
                `⚠ 未命中 Claude Code ${r.missedIn || '?'}，标记于 ${r.deprecatedSince}，${r.expiresAt} 到期后移除`,
                `保留期内旧版本客户端仍可命中本条`,
            ]));
        }
    }

    if (drafts.length) {
        L.push('');
        L.push(`        // ================= 待翻译草稿（${drafts.length} 条，chinese 为空不生效） =================`);
        for (const r of drafts) {
            const meta = [];
            if (r.risk === 'high') meta.push('语序风险高·需人工');
            else if (r.risk === 'medium') meta.push('语序风险中·需复核');
            else if (r.risk === 'low') meta.push('语序风险低·可直译');
            if (r.riskReason) meta.push(r.riskReason);
            if (r.context) meta.push(r.context);
            if (r.hits !== undefined) meta.push(`命中 ${r.hits}`);
            L.push(...renderRule(r, meta.length ? [`待翻译 · ${meta.join(' · ')}`] : ['待翻译']));
        }
    }

    L.push(`    ],`);
    L.push(`};`);
    return L.join('\n') + '\n';
}

// ---------- 主流程 ----------

function main() {
    const args = parseArgs(process.argv);

    let bundlePath = args.file;
    let version = 'unknown';
    if (!bundlePath) {
        const found = discoverBundles(args.extDirs);
        if (found.length === 0) {
            console.error('✗ 未找到已安装的 Claude Code 扩展，请用 --file 指定 webview/index.js');
            process.exit(1);
        }
        bundlePath = found[0].path;
        version = found[0].version;
        console.log(`使用最新已安装版本: ${version}`);
    }

    let src = fs.readFileSync(bundlePath, 'utf8');

    // 已汉化检测：改用原版备份
    const cjk = (src.match(/[一-鿿]/g) || []).length;
    if (cjk > 1000) {
        const bak = bundlePath + '.bak';
        if (fs.existsSync(bak)) {
            console.log(`⚠ 当前文件已汉化（含 ${cjk} 个中文字符），改用原版备份: ${bak}`);
            bundlePath = bak;
            src = fs.readFileSync(bak, 'utf8');
        }
    }
    console.log(`目标: ${bundlePath} (${(src.length / 1024 / 1024).toFixed(1)} MB)`);

    const t0 = Date.now();
    let ast;
    try {
        ast = parseSync(src, { syntax: 'ecmascript', isModule: false });
    } catch (e) {
        console.log('script 模式解析失败，改用 module 模式...');
        ast = parseSync(src, { syntax: 'ecmascript', isModule: true });
    }
    const parseMs = Date.now() - t0;

    const ex = new Extractor(src);
    ex.walk(ast, null, {});

    // 去重静态条目（同一原文多次出现）
    const seenStatic = new Map();
    for (const s of ex.static) {
        if (!seenStatic.has(s.original)) seenStatic.set(s.original, s);
    }
    const staticList = [...seenStatic.values()].sort((a, b) =>
        (a.context.startsWith('prop:') ? 0 : 1) - (b.context.startsWith('prop:') ? 0 : 1) || a.value.length - b.value.length
    );

    // 动态候选去重 + 排序（命中数高的在前 = 更可能是真文案）
    const seenDyn = new Map();
    for (const d of ex.dynamic) {
        const key = d.regex;
        if (!seenDyn.has(key) || seenDyn.get(key).hits < d.hits) seenDyn.set(key, d);
    }
    const dynList = [...seenDyn.values()].sort((a, b) => b.hits - a.hits);

    fs.mkdirSync(args.outDir, { recursive: true });
    const out = {
        source: bundlePath,
        version,
        generatedAt: new Date().toISOString(),
        generator: 'scripts/extract-ast.js (@swc/core)',
        note: '全新 AST 提取：static.original 为原始字节形态可直接替换；dynamic.regex 已含捕获组与转义，hits 为全文件实测命中数。chinese 全部留空待填写。',
        stats: {
            staticCount: staticList.length,
            dynamicCount: dynList.length,
            dynamicZeroHit: dynList.filter((d) => d.hits === 0).length,
        },
        static: staticList,
        dynamic: dynList,
    };
    const outPath = path.join(args.outDir, 'catalog-draft.json');
    fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');

    const good = dynList.filter((d) => d.hits > 0);
    if (good.length > 0) {
        console.log('\n---------- 动态候选预览（按命中数前 15） ----------');
        for (const d of good.slice(0, 15)) {
            const staticPreview = d.segments.filter((s) => s.type === 'static').map((s) => s.text).join('⟨⟩');
            console.log(`[${d.hits} 命中] ${staticPreview.length > 70 ? staticPreview.slice(0, 70) + '…' : staticPreview}`);
        }
    }

    // ---------- 目录合并：生成 translations/built-in.js ----------
    if (args.noMerge) {
        console.log(`\n输出: ${outPath}`);
        return;
    }

    const existing = loadExistingCatalog(args.catalog);
    const beforeActive = (existing.translations || []).filter((r) => r.chinese && !r.deprecatedSince).length;
    // 合并前已在保留期的规则集合：用于区分"本次新进入保留期"与"保留期延续"
    const prevDeprecated = new Set((existing.translations || []).filter((r) => r.deprecatedSince).map((r) => r.original));
    const merged = mergeCatalog(existing, staticList, dynList, src, args.retentionDays, version);

    // 新增草稿：提取到但目录里还没有的条目（静态 + 有命中的动态正则）
    let newStaticDrafts = 0;
    let newDynamicDrafts = 0;
    const addDraft = (rule, isDynamic) => {
        if (merged.knownOriginals.has(rule.original)) return;
        merged.knownOriginals.add(rule.original);
        merged.drafts.push(rule);
        if (isDynamic) newDynamicDrafts++;
        else newStaticDrafts++;
    };
    for (const s of staticList) addDraft({ original: s.original, chinese: '', context: s.context }, false);
    for (const d of dynList) {
        if (d.hits > 0 && d.compileOk) {
            addDraft({
                original: d.regex,
                chinese: '',
                regex: true,
                flags: 'g',
                risk: d.risk,
                riskReason: d.riskReason,
                context: d.context,
                hits: d.hits,
            }, true);
        }
    }

    // 回填：历史草稿缺 risk 字段的，用本次扫描的 segments 补算
    const segMap = new Map(ex.dynamic.map((d) => [d.regex, d.segments]));
    for (const r of merged.drafts) {
        if (r.regex && r.risk === undefined && segMap.has(r.original)) {
            const info = classifyRisk(segMap.get(r.original));
            if (info) {
                r.risk = info.risk;
                r.riskReason = info.riskReason;
            }
        }
    }

    // 清理：历史草稿中的噪声值与模型指令/库内部错误类目——
    // 提取器已不会再次产生它们，存量为一次性清理移除
    const beforeCleanup = merged.drafts.length;
    merged.drafts = merged.drafts.filter((r) => {
        const v = stripQuotes(r.original);
        return !isNoiseText(v) && !isSkipCategory(v);
    });
    const cleanedDrafts = beforeCleanup - merged.drafts.length;

    // scanIgnore 分诊：清理后仍无译文的草稿 = 判读过决定不翻的条目
    // （属性名标识符、技术短词、剩余模型指令等）→ 移入 scanIgnore 字段，
    // 供残留扫描过滤；日后如需翻译其中某条，直接在 translations 加规则即可。
    merged.scanIgnore = [
        ...new Set([
            ...(existing.scanIgnore || []).map(normalizePlaceholders),
            ...merged.drafts.map((r) => normalizePlaceholders(stripQuotes(r.original)).trim()),
        ]),
    ];
    const scanIgnored = merged.drafts.length;
    merged.drafts = [];

    // 过期条目审计清单
    if (merged.expired.length > 0) {
        fs.mkdirSync(args.outDir, { recursive: true });
        fs.writeFileSync(
            path.join(args.outDir, 'expired.json'),
            JSON.stringify({ generatedAt: new Date().toISOString(), count: merged.expired.length, items: merged.expired }, null, 2) + '\n'
        );
    }

    const rendered = renderCatalog({
        existing,
        active: merged.active,
        deprecated: merged.deprecated,
        drafts: merged.drafts,
        scanIgnore: merged.scanIgnore,
        version: existing.version || '1.0.0',
        bundleVersion: version,
    });
    fs.writeFileSync(args.catalog, rendered);

    // ---------- 汇总诊断 ----------
    const staticAnchored = staticList.filter((s) => s.context.startsWith('prop:')).length;
    const zeroHit = dynList.filter((d) => d.hits === 0).length;
    const newlyDeprecated = merged.deprecated.filter((r) => !prevDeprecated.has(r.original)).length;

    console.log('\n========== 扫描与目录统计 ==========');
    console.log(`扫描: Claude Code ${version} · ${(src.length / 1024 / 1024).toFixed(1)}MB · SWC 解析 ${parseMs}ms`);
    console.log(`扫描到: 静态候选 ${staticList.length} 条（显示锚点 ${staticAnchored} / 中性兜底 ${staticList.length - staticAnchored}）`);
    console.log(`        动态候选 ${dynList.length} 条（有命中 ${dynList.length - zeroHit} / 零命中需人工 ${zeroHit}，见 catalog-draft.json）`);
    console.log(`目录: ${path.relative(process.cwd(), args.catalog)}`);
    console.log(`  生效规则:      ${merged.active.length} 条（上次 ${beforeActive} 条）`);
    console.log(`  新增待翻译:    ${newStaticDrafts + newDynamicDrafts} 条（静态 ${newStaticDrafts} / 动态正则 ${newDynamicDrafts}）——chinese 为空不生效`);
    const draftRegex = merged.drafts.filter((r) => r.regex);
    const riskLow = draftRegex.filter((r) => r.risk === 'low').length;
    const riskMid = draftRegex.filter((r) => r.risk === 'medium').length;
    const riskHigh = draftRegex.filter((r) => r.risk === 'high').length;
    console.log(`  语序风险分布:  🟢直译安全 ${riskLow} / 🟡需复核 ${riskMid} / 🔴必须人工 ${riskHigh}（动态正则草稿 ${draftRegex.length} 条）`);
    console.log(`  未命中:        ${newlyDeprecated} 条本次进入保留期（保留期共 ${merged.deprecated.length} 条，${args.retentionDays} 天后到期移除）`);
    console.log(`  过期移除:      ${merged.expired.length} 条${merged.expired.length ? `（审计清单: ${path.join(args.outDir, 'expired.json')}）` : ''}`);
    console.log(`  待翻译草稿:    ${merged.drafts.length} 条累计`);
    console.log(`  scanIgnore:    ${merged.scanIgnore.length} 条（判读过决定不翻，残留扫描自动过滤）`);
    if (cleanedDrafts > 0) console.log(`  噪声清理:      ${cleanedDrafts} 条草稿移除（SVG/CSS 哈希/标识符/模型指令/库错误等，提取器已源头排除）`);
    console.log(`\n输出: ${outPath}`);
    console.log(`      ${args.catalog}`);
}

main();

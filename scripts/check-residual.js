#!/usr/bin/env node
/**
 * 残留扫描器：把目录套用到原版 bundle，再检测翻译结果中残留的英文文案。
 *
 * 这是识别端的"结果安全网"：不管漏因是什么（启发式没接住、排除误伤、
 * 上游新形态、属性名不在白名单），只要界面上还会显示英文就会进清单。
 * 它度量的是翻译结果本身，而非识别规则的覆盖。
 *
 * 机制：
 *   1. 用 translations/built-in.json 母版的全部规则（文本 + 正则，skip 条目跳过）套用原版 bundle
 *   2. SWC 解析翻译后文件，收集残留的英文文案字符串
 *   3. 自动排除三类"非漏翻"（均非人工维护）：
 *      - skip 条目原文（规则级决定不翻，原因见其 remark；${} 归一化比对）
 *      - 规则 chinese 自带的英文片段（注入字典的键等——翻译自己带进输出的英文）
 *      - 可选的 scanIgnore 字段（${} 归一化比对，一般用不到）
 *   4. 对照基线
 *
 * 基线工作流：首次运行全量列出 → 人工分诊（该翻的翻进目录 / 不该翻的标 skip）
 *   → pnpm run check --update-baseline 存档 → 之后每次只醒目提示"新增"的。
 *
 * 用法：
 *   node scripts/check-residual.js                    # 全量检测并与基线对比
 *   node scripts/check-residual.js --update-baseline  # 把当前结果存为基线
 *   node scripts/check-residual.js --file <path.js>   # 指定 bundle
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
        catalog: path.join(__dirname, '..', 'translations', 'built-in.json'),
        outDir: path.join(__dirname, 'out'),
        updateBaseline: false,
    };
    for (let i = 2; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--file') args.file = argv[++i];
        else if (a === '--ext-dir') args.extDirs.push(argv[++i]);
        else if (a === '--catalog') args.catalog = argv[++i];
        else if (a === '--out-dir') args.outDir = argv[++i];
        else if (a === '--update-baseline') args.updateBaseline = true;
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

// ---------- 翻译套用（与 lib/translator.js 同一套行为） ----------

function applyCatalog(src, rules) {
    let content = src;
    let applied = 0;
    const eligible = rules.filter((r) =>
        !r.skip && r.original && r.chinese &&
        r.logicUse !== 'protocol' && r.logicUse !== 'boundary');
    // 与 lib/translator.js 对齐：正则与 replaceAll:false 先于静态规则应用——
    // 静态规则可能消耗正则规则的锚点（如注入字典依赖的英文原文），顺序不一致会导致
    // check 验证的产物与真实翻译产物不同
    const loopRules = eligible.filter((r) => r.regex || r.replaceAll === false);
    const statics = eligible.filter((r) => !r.regex && r.replaceAll !== false);
    for (const rule of [...loopRules, ...statics]) {
        try {
            if (rule.regex) {
                content = content.replace(new RegExp(rule.original, rule.flags || 'g'), rule.chinese);
            } else if (rule.replaceAll === false) {
                content = content.replace(rule.original, rule.chinese);
            } else {
                content = content.replaceAll(rule.original, rule.chinese);
            }
            applied++;
        } catch (e) {
            console.warn('规则应用失败:', rule.original.slice(0, 40), String(e).slice(0, 60));
        }
    }
    return { content, applied };
}

// ---------- 残留文案判定 ----------

/** ${xxx} 归一化：minifier 每版都改变量名，比对前统一成 ${} */
function normalizePlaceholders(s) {
    return s.replace(/\$\{[^{}]*\}/g, '${}');
}

/**
 * 残留候选：形似"给人看的英文"的字符串。
 * 已翻译的含中日韩字符，天然排除；再滤掉标识符/路径/代码形态。
 */
function isResidualText(s) {
    if (typeof s !== 'string') return false;
    const t = s.trim();
    if (t.length < 3 || t.length > 300) return false;
    if (!/[a-z]/.test(t)) return false;
    if (/[一-鿿Ѐ-ӿ぀-ヿ가-힯]/.test(t)) return false; // 已翻或非拉丁
    if (/^[a-z0-9_$\-./\\:,#@%]+$/.test(t)) return false; // 标识符/路径/kebab-case
    if (/[;{}=<>`]|=>|::|\(\)\s*;/.test(t)) return false; // 代码特征
    if (/^(?:https?:\/\/|www\.|data:|file:|blob:)/i.test(t)) return false;
    if (/\.(js|css|json|ts|png|svg|woff2?|md|map)\b/i.test(t) && !/\s[a-z]/.test(t)) return false;

    const words = t.split(/\s+/);
    const isSentence = words.length >= 2 && /[A-Za-z]{3}/.test(t);
    const isTitle = words.length === 1 && /^[A-Z][a-z]+$/.test(t);
    return isSentence || isTitle;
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
    }

    let src = fs.readFileSync(bundlePath, 'utf8');
    // 已汉化检测：只看文件名——存在 .bak 即视为已汉化，改用原版备份套用规则
    const bak = bundlePath + '.bak';
    if (fs.existsSync(bak)) {
        bundlePath = bak;
        src = fs.readFileSync(bak, 'utf8');
    }

    // 1. 加载目录并套用
    delete require.cache[require.resolve(path.resolve(args.catalog))];
    const catalog = require(path.resolve(args.catalog));
    const rules = catalog.translations || [];

    // —— 非漏翻排除集（自动推导，无需人工登记）——
    // 源码转义还原：规则里的 \uXXXX 等与 SWC 解析输出同为解码后形态，比对前统一
    const decodeEscapes = (s) => {
        if (!s.includes('\\')) return s;
        try { return JSON.parse('"' + s.replace(/"/g, '\\"') + '"'); } catch { return s; }
    };
    // 1) skip 条目原文：规则级"决定不翻"，不算残留（原因在 remark 留档）
    const skipStatic = new Set();
    const skipRegexes = [];
    for (const r of rules) {
        if (!r.skip || !r.original) continue;
        if (r.regex) {
            try { skipRegexes.push(new RegExp(r.original)); } catch { /* 无效正则忽略 */ }
        } else {
            skipStatic.add(normalizePlaceholders(decodeEscapes(r.original.replace(/^["'`]/, '').replace(/["'`]$/, ''))));
        }
    }
    // 2) 规则 chinese 自带的带引号英文片段：注入字典的键等——翻译自己带进
    //    输出的英文，扫描器不应报为漏翻（与注入规则天然同步，不会漏登记）
    const injectedKeys = new Set();
    for (const r of rules) {
        if (r.skip || !r.chinese) continue;
        for (const m of r.chinese.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g)) {
            const seg = decodeEscapes(m[1] ?? m[2] ?? m[3]);
            if (seg && /[A-Za-z]/.test(seg) && !/[㐀-鿿]/.test(seg)) {
                injectedKeys.add(normalizePlaceholders(seg));
            }
        }
    }
    const t0 = Date.now();
    const { content, applied } = applyCatalog(src, rules);
    const appliedMs = Date.now() - t0;

    // 2. 残留检测（SWC 解析翻译后文件）
    let ast;
    try {
        ast = parseSync(content, { syntax: 'ecmascript', isModule: false });
    } catch (e) {
        ast = parseSync(content, { syntax: 'ecmascript', isModule: true });
    }

    const seen = new Set();
    const residuals = [];
    const scan = (node) => {
        if (!node || typeof node !== 'object') return;
        if (node.type === 'StringLiteral' && typeof node.value === 'string') {
            collect(node.value);
        } else if (node.type === 'TemplateLiteral' && node.quasis) {
            for (const q of node.quasis) {
                if (q.value && typeof q.value.cooked === 'string') collect(q.value.cooked);
            }
        }
        for (const k of Object.keys(node)) {
            if (k === 'span' || k === 'loc' || k === 'range') continue;
            const v = node[k];
            if (Array.isArray(v)) v.forEach(scan);
            else if (v && typeof v === 'object') scan(v);
        }
    };
    function collect(v) {
        const t = v.trim();
        if (!t || seen.has(t)) return;
        seen.add(t);
        if (!isResidualText(t)) return;
        residuals.push(t);
    }
    scan(ast);

    // 3. 过滤：skip 原文 / 注入键 / 可选 scanIgnore（归一化比对）
    const manualIgnore = new Set((catalog.scanIgnore || []).map(normalizePlaceholders));
    const exBySkip = [], exByInjected = [], exByManual = [];
    const filtered = residuals.filter((s) => {
        const ns = normalizePlaceholders(s);
        if (skipStatic.has(ns)) { exBySkip.push(s); return false; }
        if (injectedKeys.has(ns)) { exByInjected.push(s); return false; }
        if (manualIgnore.has(ns)) { exByManual.push(s); return false; }
        // regex skip：模式针对源码文本设计，对裸值/带引号/带反引号三种形态试探
        if (skipRegexes.length &&
            skipRegexes.some((re) => {
                try { return re.test(s) || re.test(`"${s}"`) || re.test('`' + s + '`'); }
                catch { return false; }
            })) { exBySkip.push(s); return false; }
        return true;
    });
    const exSkip = exBySkip.length, exInjected = exByInjected.length, exManual = exByManual.length;

    // 4. 与基线对比：新增的排最前
    const baselinePath = path.join(args.outDir, 'residual-baseline.json');
    const baseline = fs.existsSync(baselinePath)
        ? new Set(JSON.parse(fs.readFileSync(baselinePath, 'utf8')))
        : null;
    // 句子形态（多词）是真信号，排最前；单词形态多为键名/组件名，靠后待分诊
    const sortKey = (s) => (/\s/.test(s.trim()) ? 0 : 1);
    filtered.sort((a, b) => sortKey(a) - sortKey(b) || a.length - b.length);
    const isNew = (s) => !baseline || !baseline.has(s);
    const newList = baseline ? filtered.filter(isNew) : [];

    // 5. 输出
    fs.mkdirSync(args.outDir, { recursive: true });
    const outPath = path.join(args.outDir, 'residual.json');
    fs.writeFileSync(
        outPath,
        JSON.stringify(
            {
                source: bundlePath,
                version,
                generatedAt: new Date().toISOString(),
                appliedRules: applied,
                totalRules: rules.length,
                residualCount: filtered.length,
                newCount: baseline ? newList.length : null,
                items: filtered,
                excluded: { skip: exBySkip, injected: exByInjected, scanIgnore: exByManual },
            },
            null,
            2
        ) + '\n'
    );

    if (args.updateBaseline) {
        fs.writeFileSync(baselinePath, JSON.stringify(filtered, null, 2) + '\n');
    }

    console.log('\n========== 残留扫描报告 ==========');
    console.log(`扫描: Claude Code ${version} · 套用规则 ${applied}/${rules.length} 条 (${appliedMs}ms)`);
    const sentences = filtered.filter((s) => /\s/.test(s.trim())).length;
    console.log(`残留英文文案: ${filtered.length} 条（句子形态 ${sentences} / 单词形态 ${filtered.length - sentences}）`);
    console.log(`              原始候选 ${residuals.length} 条 · 自动排除 skip ${exSkip} 条 / 注入键 ${exInjected} 条` +
        (exManual ? ` / scanIgnore ${exManual} 条` : ''));
    if (baseline) {
        console.log(`其中新增:     ${newList.length} 条（相对基线 ${baseline.size} 条）`);
    } else {
        console.log('基线: 未建立（分诊后运行 --update-baseline 存档，之后只提示新增）');
    }
    console.log(`\n残留清单: ${outPath}`);

    const show = baseline ? newList : filtered;
    if (show.length > 0) {
        console.log(`\n---------- ${baseline ? '新增残留（前 30）' : '残留预览（前 30）'} ----------`);
        for (const s of show.slice(0, 30)) {
            console.log(' -', JSON.stringify(s.length > 75 ? s.slice(0, 75) + '…' : s));
        }
        if (show.length > 30) console.log(`… 共 ${show.length} 条`);
    }
}

main();

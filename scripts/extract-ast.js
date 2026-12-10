#!/usr/bin/env node
/**
 * AST 版字符串提取器（全新实现，基于 @swc/core，不依赖旧规则）
 *
 * 扫描全部基于 AST 进行，不使用正则启发式扫描：
 *   1. 在 AST 上重建渲染树语义——只有确认是"显示文案"位置的字符串才入选：
 *      - 元素构造调用（minified 后形如 d("div",{...}, child) / Ee("svg", Object.assign(...), ...)）：
 *        标签名永远不翻译；props 只按 UI_PROPS 判定；children 实参仅文本容器标签才是文案
 *      - 显示上下文不跨元素/非 UI 属性边界继承，避免 children: d("svg",{d:"M..."}) 污染
 *      - UI 属性值：label / title / children / placeholder / alt / aria-label 等
 *      - UI 函数参数：showNotification(...) 等
 *      - 比较（=== / case）、对象 key、成员属性、SVG/图形属性、IPC 消息字段一律排除
 *   1.5 作用域感知的常量引用解析——UI 位置引用的变量会追到它的字符串/对象定义：
 *      - description: oHe / children: titleVar / d(Comp, propsVar) / config.label
 *      - 系统提示词、tool result 不是 UI 锚点，因此不会被常量解析升级
 *   2. 动态字符串自动生成正则规则（本项目此前完全依赖人工归纳）：
 *      - 模板字面量 `Run ${x} in terminal`  → `Run ([\w$…]+) in terminal`
 *      - '+' 拼接链  "msg "+n+" end"        → "msg "\+([\w$…]+)\+" end"
 *      - 数组混合元素 children:["a",x,"b"]  → "a",([^,\[\]]+),"b"
 *      捕获组按占位符表达式形态自动选择匹配器，并对每条候选做编译与实测命中校验。
 *   3. 输出分层：
 *      - 有 UI 锚点的候选 → catalog-draft.json，并合并进 translations/built-in.js
 *      - 中性兜底候选（无结构化锚点，可能含系统提示词/tool result）→ neutral-candidates.json
 *        默认不进入翻译目录，供人工分诊；--include-neutral 可恢复旧行为
 *
 * 已知实现细节：
 *   - SWC span 是 1-based 的 UTF-8 字节偏移，脚本内做了字节→字符映射
 *   - 逗号拼接的通用匹配器较保守，复杂表达式会让候选命中数为 0——这些进入"需人工"清单
 *
 * 用法：
 *   node scripts/extract-ast.js                # 自动定位本机最新版 bundle（有 .bak 时改用原版）
 *   node scripts/extract-ast.js --file <path>  # 指定文件
 *   node scripts/extract-ast.js --include-neutral  # 把中性候选也并入目录（不推荐）
 *   node scripts/extract-ast.js --json-out translations/built-in.json --no-write-js
 *     # 额外写出 JSON 目录，且不改动 built-in.js（JSON 迁移期）
 *   node scripts/extract-ast.js --file <path> --clean --json-out translations/built-in.json
 *     # 干净识别：chinese 全空；正则条目带 sample（首次命中的原文）
 *   node scripts/extract-ast.js --file <path> --clean --json-out translations/built-in.json --merge
 *     # 以既有母版为基准精准合并：译文/skip 原样保留；识别不到的先拿原文反查源码，
 *     # 源码里还在 = 提取盲区不标过期（识别恢复时自动清时间戳），源码里也没有才标
 *     # expireAt（发现日）与 removeAt（expireAt+40 天，到期删除）；新候选追加末尾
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
        jsonOut: null, // 设置后额外写出 JSON 目录（如 translations/built-in.json）
        writeJs: true, // false = 不写回 built-in.js（JSON 迁移期用）
        clean: false, // 干净识别：只输出候选（chinese 全空），不合并既有译文
        merge: false, // 配合 --clean：以既有 json 母版为基准精准合并（不整文件重写）
        retentionDays: 30,
        noMerge: false,
        includeNeutral: false,
        debug: false,
    };
    for (let i = 2; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--file') args.file = argv[++i];
        else if (a === '--ext-dir') args.extDirs.push(argv[++i]);
        else if (a === '--out-dir') args.outDir = argv[++i];
        else if (a === '--catalog') args.catalog = argv[++i];
        else if (a === '--json-out') args.jsonOut = argv[++i];
        else if (a === '--no-write-js') args.writeJs = false;
        else if (a === '--clean') args.clean = true;
        else if (a === '--merge') args.merge = true;
        else if (a === '--retention-days') args.retentionDays = parseInt(argv[++i], 10) || 30;
        else if (a === '--no-merge') args.noMerge = true;
        else if (a === '--include-neutral') args.includeNeutral = true;
        else if (a === '--debug') args.debug = true;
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
    'header', 'hint', 'emptyText', 'confirmation', 'aria-label', 'alt',
    'aria-description', 'aria-valuetext',
]);

/**
 * 组件自定义 props / 配置对象中承载文案的 key（从实际 bundle 观察归纳）：
 * 这些对象常经运行时参数流动，静态追不到引用，按 key 名以 soft 语义升级。
 * soft 语义（isProseLike + isSoftText）负责把关内容，误报只会落入待翻译草稿
 * （chinese 为空不生效），不会影响已生效规则。
 */
const SOFT_UI_KEYS = new Set([
    'action', 'sentence', 'signInLabel', 'closeTooltip', 'emptyMessage',
    'displayName', 'busyLabel', 'shortLabel', 'confirmLabel', 'confirmText',
    'caution', 'warning', 'errorNote', 'words', 'word', 'value', 'run',
    'uncounted', 'resizeLabel', 'lead',
    'help', 'empty', 'note', 'problem', 'button',
    'edit', 'send', 'close', 'remove', 'running', 'waiting', 'failed',
]);

/** UI 函数：参数位置上的字符串视为文案 */
const UI_CALLS = new Set([
    'showNotification', 'showToast', 'showInformationMessage',
    'showWarningMessage', 'showErrorMessage', 'confirm', 'prompt', 'alert',
]);

/** IPC 函数：其参数子树中的字符串一律是协议值，绝不翻译 */
const IPC_CALLS = new Set(['sendRequest', 'postMessage']);

/**
 * 字符串/数组处理方法：参数是代码值（"Line |" 这类解析标记、颜色值、格式化片段）。
 * 这些方法的返回值不渲染，调用点上下文不作为文案依据。
 */
const CODE_METHODS = new Set([
    'indexOf', 'lastIndexOf', 'includes', 'startsWith', 'endsWith',
    'replace', 'replaceAll', 'split', 'join', 'slice', 'substring', 'substr',
    'toLowerCase', 'toUpperCase', 'trim', 'trimStart', 'trimEnd',
    'padStart', 'padEnd', 'charAt', 'charCodeAt', 'match', 'matchAll',
    'search', 'test', 'exec', 'concat', 'normalize', 'localeCompare',
]);

/**
 * 结构性属性：值永远不是文案，整棵子树直接跳过。
 *
 * 只放“确定不会承载文案”的 key。像 name / step / type / value 这类
 * 既可能是 DOM 属性、又可能是 UI 命名空间对象（name:{label,placeholder}），
 * 不能整棵跳过，否则会把里面的真实文案一起误杀——它们的叶子值会由
 * 中性兜底的“无空格标识符”规则自然过滤掉。
 */
const CODE_PROPS = new Set([
    'id', 'class', 'className', 'key', 'ref', 'style',
    'testId', 'testid', 'data-testid', 'data-test-id',
    // SVG path / 字体栈 / 内联 HTML：值可能像人话，但属于代码
    'd', 'fontFamily',
    'innerHTML', 'dangerouslySetInnerHTML',
    // SWC / 运行时包装字段
    'ctxt', 'optional', 'spread',
]);

/** 渲染元素标签：minified 后构造器名不可靠，用“首参是标签 + props 对象”的形状识别 */
const ELEMENT_TAGS = new Set([
    // HTML
    'a', 'abbr', 'address', 'article', 'aside', 'audio', 'b', 'base', 'bdi', 'bdo',
    'blockquote', 'body', 'br', 'button', 'canvas', 'caption', 'cite', 'code', 'col',
    'colgroup', 'data', 'dd', 'del', 'details', 'dfn', 'dialog', 'div', 'dl', 'dt',
    'em', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3',
    'h4', 'h5', 'h6', 'head', 'header', 'hr', 'html', 'i', 'iframe', 'img', 'input',
    'ins', 'kbd', 'label', 'legend', 'li', 'link', 'main', 'map', 'mark', 'menu',
    'meta', 'meter', 'nav', 'noscript', 'object', 'ol', 'optgroup', 'option', 'output',
    'p', 'picture', 'pre', 'progress', 'q', 'rp', 'rt', 'ruby', 's', 'samp', 'script',
    'section', 'select', 'slot', 'small', 'source', 'span', 'strong', 'style', 'sub',
    'summary', 'sup', 'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th',
    'thead', 'time', 'title', 'tr', 'track', 'u', 'ul', 'var', 'video', 'wbr', 'xhtml',
    // SVG
    'svg', 'g', 'defs', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline',
    'polygon', 'text', 'tspan', 'textPath', 'use', 'mask', 'clipPath',
    'linearGradient', 'radialGradient', 'pattern', 'image', 'marker', 'symbol',
    'filter', 'stop', 'animate', 'desc', 'foreignObject',
]);

/** 文本容器标签：其直接字符串子节点是界面文案；图形容器（svg/path 等）则不是 */
const TEXT_TAGS = new Set([
    'a', 'abbr', 'address', 'article', 'aside', 'b', 'bdi', 'bdo', 'blockquote',
    'button', 'caption', 'cite', 'dd', 'del', 'details', 'dfn', 'dialog',
    'div', 'dl', 'dt', 'em', 'fieldset', 'figcaption', 'figure', 'footer', 'form',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'i', 'ins', 'label', 'legend',
    'li', 'main', 'mark', 'menu', 'nav', 'ol', 'optgroup', 'option', 'output', 'p',
    'q', 'rp', 'rt', 'ruby', 's', 'section', 'small', 'span', 'strong',
    'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'th', 'thead', 'tfoot', 'time',
    'tr', 'u', 'ul',
    // 代码/键盘类标签（code/pre/kbd/samp/var）的内容是代码，不是文案，故意排除
    // SVG 文本节点（title/desc 是 tooltip/描述，text 是可见文本）
    'text', 'tspan', 'textPath', 'title', 'desc', 'foreignObject',
]);

/** 比较运算符：两侧的字符串是逻辑值，不翻译 */
const CMP_OPS = new Set(['==', '===', '!=', '!==', '<', '>', '<=', '>=', 'in', 'instanceof']);

const escRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * 从正则模式提取最长"必需字面量"片段（与 lib/translator.js 同款）。
 * 任何匹配都必须包含该片段 → 可用 indexOf 预定位，避免全文回溯。
 */
function longestLiteralRun(pattern) {
    let best = '';
    let cur = '';
    let i = 0;
    while (i < pattern.length) {
        const c = pattern[i];
        if (c === '\\') {
            const n = pattern[i + 1];
            if (n !== undefined && /[a-zA-Z0-9]/.test(n)) {
                if (cur.length > best.length) best = cur;
                cur = '';
            } else if (n !== undefined) {
                cur += n;
            }
            i += 2;
            continue;
        }
        if (c === '[') {
            if (cur.length > best.length) best = cur;
            cur = '';
            let j = i + 1;
            if (pattern[j] === '^') j++;
            while (j < pattern.length && pattern[j] !== ']') {
                if (pattern[j] === '\\') j += 2;
                else j++;
            }
            i = j + 1;
            continue;
        }
        if ('(){}|*+?^$.'.includes(c)) {
            if (cur.length > best.length) best = cur;
            cur = '';
            i++;
            continue;
        }
        cur += c;
        i++;
    }
    if (cur.length > best.length) best = cur;
    return best;
}

/**
 * 高效统计正则在源码中的命中：先 indexOf 字面量锚点，只在候选窗口内 exec。
 * 无可靠锚点（<4 字符）或锚点出现过多时退回全文扫描。
 * hits 上限 100（排序/分桶足够，避免无界循环）。
 */
function countRegexHits(src, pattern, { maxHits = 100, needSample = true } = {}) {
    let hits = 0;
    let sample = null;
    let compileOk = true;
    let re;
    try {
        re = new RegExp(pattern, 'g');
    } catch (e) {
        return { hits: 0, sample: null, compileOk: false };
    }

    const collect = (text, offset) => {
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(text)) !== null) {
            hits++;
            if (sample === null && needSample && m[0]) {
                sample = m[0].length > 300 ? m[0].slice(0, 300) + '…' : m[0];
            }
            if (m.index === re.lastIndex) re.lastIndex++;
            if (hits >= maxHits) return;
        }
        void offset;
    };

    const literal = longestLiteralRun(pattern);
    if (literal.length >= 4) {
        const positions = [];
        let pos = src.indexOf(literal);
        while (pos >= 0 && positions.length < 200) {
            positions.push(pos);
            pos = src.indexOf(literal, pos + 1);
        }
        if (positions.length === 0) {
            return { hits: 0, sample: null, compileOk: true };
        }
        // 窗口：锚点前后各留足模式跨度（含惰性占位上限 300 + 静态段）
        const MARGIN = 4000;
        const windows = positions
            .map((p) => [Math.max(0, p - MARGIN), Math.min(src.length, p + literal.length + MARGIN)])
            .sort((a, b) => a[0] - b[0]);
        const merged = [];
        for (const w of windows) {
            const last = merged[merged.length - 1];
            if (last && w[0] <= last[1]) last[1] = Math.max(last[1], w[1]);
            else merged.push(w);
        }
        for (const [ws, we] of merged) {
            collect(src.slice(ws, we), ws);
            if (hits >= maxHits) break;
        }
        return { hits, sample, compileOk };
    }

    // 无锚点：全文扫描（封顶 maxHits）
    collect(src, 0);
    return { hits, sample, compileOk };
}

/**
 * 动态占位：非贪婪、带上限。
 * 设计原则——静态段用 AST 给的原文精确匹配；动态段只做占位捕获，
 * 不解析表达式内部（不认 ${}、调用、三元结构），避免模式爆炸与误匹配。
 * 惰性量词靠后面的静态锚点收口；末尾动态用贪婪 + 结束前瞻。
 */
// 上限 600：混合数组中间可能是较长的元素调用（336 实测 Highlight 中间 d("div",{…}) 369 字符）
const PH_LAZY = '([\\s\\S]{1,600}?)';
const PH_TRAIL = '([\\s\\S]{1,600}?)(?=[,;\\]\\)]|$)'; // 末位：停在 , ; ] ) 或串尾
// 模板占位 ${...}：
// - 允许 {} 一层嵌套（${foo({a:1})}）
// - 允许内部出现反引号（嵌套模板 ${cond?`x`:"y"}，336 里大量存在）
// - 不靠“禁反引号”防跨模板，靠模式里 ${} 前的静态段/起始 ` 锚定；
//   ${ 到首个深度 0 的 } 为止，不会吞到别的模板。
const PH_TMPL = '(\\$\\{(?:[^{}]|\\{[^{}]*\\})*\\})';

/** 动态/结构性 key：值整棵子树都不是文案 */
function isCodePropKey(keyName) {
    if (!keyName || typeof keyName !== 'string') return false;
    if (CODE_PROPS.has(keyName)) return true;
    if (/^data-/i.test(keyName)) return true;
    return false;
}

/**
 * SVG path 数据形态：以路径命令字母开头，且只含命令字母/数字/空格/逗号/小数点/负号。
 * 例：M4 6L8 10L12 6、M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18
 * 普通英文（Moving on）含有命令字母之外的字符，不会命中。
 */
const PATH_DATA_RE = /^[MmLlHhVvCcSsQqTtAaZz][0-9.,\sMmLlHhVvCcSsQqTtAaZz-]*$/;

function isPathData(text) {
    return typeof text === 'string' && PATH_DATA_RE.test(text.trim());
}

/** CSS Module 生成的类名：children_iHnHpw、text_qR_Jng、label_z-uRTA */
const CSS_MODULE_RE = /^[A-Za-z][\w-]*_[A-Za-z0-9_-]{1,}$/;

/** 是否可能是可翻译文案：有字母、非空、非纯符号、非标签名、非 path/CSS 类名 */
function isTranslatableText(text) {
    if (typeof text !== 'string') return false;
    const s = text.trim();
    if (s.length < 2) return false;
    if (!/[A-Za-z]/.test(s)) return false;
    if (isPathData(s) || CSS_MODULE_RE.test(s)) return false;
    if (/^(?:https?:\/\/|www\.)/i.test(s)) return false; // URL 不翻译
    if (/^#[0-9a-fA-F]{3,8}$/.test(s)) return false; // 颜色值
    if (/^(?:null|true|false|undefined|NaN|Infinity)$/.test(s)) return false; // JS 字面量
    if (!/\s/.test(s)) {
        if (ELEMENT_TAGS.has(s)) return false;
        if (/^\d+[A-Za-z]{1,3}$/.test(s)) return false; // 7d / 24h 这类格式化片段
        if (s.includes('_')) return false; // CSS module / 标识符
        if ((s.match(/-/g) || []).length >= 2) return false; // kebab-case 代码
        if ((s.match(/\./g) || []).length >= 2) return false; // meta.diff.header
        if ((s.match(/[\[\]{}()\\|^$*+?]/g) || []).length >= 6) return false; // 正则源码
    }
    return true;
}

/**
 * 动态候选的静态段中必须存在"有效文案"：
 * 至少一段含 ≥2 个连续字母，且拼起来不像 URL/路径/纯符号——
 * 否则 `${a}${b}`、`\`${u}/${v}\`` 这类纯代码模板会以超高命中数刷榜。
 */
function hasMeaningfulStatic(texts) {
    const joined = texts.filter(Boolean).join('');
    if (isSystemPromptText(joined)) return false;
    if (!isTranslatableText(joined)) return false;
    if (/[:/\\]/.test(joined) && !/[A-Za-z]{3}\s/.test(joined)) return false; // 路径/URL 形态
    if (/^(?:https?:|www\.|\/|\.\/|file:|data:)/i.test(joined)) return false;
    return true;
}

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

/**
 * 系统提示词 / tool result 的形态特征：XML 风格标签、协议前缀。
 * 这些字符串可能出现在 message/text 字段里，但不是界面文案。
 */
function isSystemPromptText(t) {
    if (typeof t !== 'string') return false;
    if (/<\/?[a-zA-Z_][\w-]*(?:\s[^>]*)?>/.test(t)) return true;
    if (/^\[(?:Request|Tool|System|Reminder)\b/i.test(t.trim())) return true;
    return false;
}

function isProseLike(t) {
    if (isSystemPromptText(t)) return false;
    if (!isTranslatableText(t)) return false;
    const s = t.trim();
    if (s.length > 300) return false;
    if (/^[a-z0-9_$\-./\\:]+$/i.test(s)) return false; // 标识符/路径形态（无空格）
    const first = s.match(/[A-Za-z]/);
    return first && (first[0] === first[0].toUpperCase() || /^[A-Z][a-z]{1,20}$/.test(s));
}

/**
 * soft 容器（组件自定义 props / 配置对象）里的安全护栏：
 * 多行文本、以 [ / # 开头的协议标记仍视为非文案。
 * 硬锚点（children/label 等）不受此限制。
 */
function isSoftText(text) {
    if (typeof text !== 'string') return false;
    const s = text.trim();
    return !text.includes('\n') && !/^[\[#]/.test(s);
}

// ---------- 决策账本（translations/decisions.json） ----------
//
// 唯一的“是否翻译”人工决策来源：
//   { "decisions": { "<value|original|regex>": {
//       "action": "translate" | "ignore",
//       "reason": "...",                          // ignore 时记录原因
//       "logic": "internal" | "boundary" | "protocol"
//   } } }
//
// 发布不变量：built-in.js 只装 action=translate 且译文非空的条目。
// 未决策（pending）永远不进入发布目录。

const DECISIONS_PATH = path.join(__dirname, '..', 'translations', 'decisions.json');

function loadDecisions() {
    if (!fs.existsSync(DECISIONS_PATH)) return {};
    try {
        const data = JSON.parse(fs.readFileSync(DECISIONS_PATH, 'utf8'));
        return data.decisions || {};
    } catch (e) {
        console.error(`⚠ decisions.json 解析失败，按空决策处理: ${e.message}`);
        return {};
    }
}

/** 兼容旧版字符串形态：'ui' → translate，'ignore' → ignore */
function normalizeDecision(entry) {
    if (!entry) return null;
    if (entry === 'ui') return { action: 'translate' };
    if (entry === 'ignore') return { action: 'ignore', reason: 'legacy' };
    if (typeof entry !== 'object') return null;
    const action = entry.action === 'ignore' ? 'ignore'
        : entry.action === 'translate' ? 'translate' : null;
    if (!action) return null;
    return { ...entry, action };
}

/**
 * decisions.json 里为静态字面量补译文时可以只写纯文本；
 * 若原文字面量自带引号，替换时必须保持同样的引号包裹，否则会产生语法错误。
 */
function wrapChineseForLiteral(original, chinese) {
    if (!chinese || typeof chinese !== 'string') return chinese;
    const q = original[0];
    if (q !== '"' && q !== "'" && q !== '`') return chinese;
    if (chinese.length >= 2 && chinese[0] === q && chinese[chinese.length - 1] === q) return chinese;
    const escaped = chinese.replace(/\\/g, '\\\\').replace(new RegExp(q === '`' ? '`' : q, 'g'), '\\' + q);
    return q + escaped + q;
}

/** 静态候选/规则：先按原始字节形态查，再按纯文本 value 查 */
function decisionForStatic(decisions, item) {
    return normalizeDecision(decisions[item.original] ?? decisions[item.value]);
}

/** 动态规则：按正则源码查 */
function decisionForDynamic(decisions, item) {
    return normalizeDecision(decisions[item.regex] ?? decisions[item.original]);
}

/** 规则原文（含引号/转义）→ 纯文本，用于决策查找与人工阅读 */
function decodeLiteralRaw(raw) {
    if (typeof raw !== 'string') return raw;
    if (raw.startsWith('`') && raw.endsWith('`')) return raw.slice(1, -1);
    if (raw.startsWith('"') && raw.endsWith('"')) {
        try { return JSON.parse(raw); } catch (e) { return raw.slice(1, -1); }
    }
    if (raw.startsWith("'") && raw.endsWith("'")) {
        return raw.slice(1, -1).replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    }
    return raw;
}

/**
 * 动态候选的静态段里是否至少有一个“具体锚点”。
 * " of " / " and" 这类纯连接词/冠词不足以定位句子，语序无法推断。
 */
const CONNECTIVE_WORD = /^(?:of|on|and|or|to|for|in|at|by|with|from|as|is|are|was|were|the|a|an)$/i;
function hasStrongStaticAnchor(segments) {
    for (const s of segments) {
        if (s.type !== 'static' || !s.text) continue;
        const words = s.text.split(/[^A-Za-z]+/).filter(Boolean);
        if (words.some((w) => w.length >= 3 && !CONNECTIVE_WORD.test(w))) return true;
    }
    return false;
}

/**
 * 整词黑名单：命令运行时 / 键盘修饰键与功能键 / 技术缩写。
 * 独立出现时不翻译（npx、Tab、Ctrl、URL…）。
 * 不含 Delete/Home/End 等可能作按钮文案的词。
 */
const TOKEN_BLACKLIST = new Set([
    // 命令与运行时
    'npx', 'npm', 'node', 'pnpm', 'yarn', 'bun', 'deno',
    'git', 'curl', 'wget', 'brew', 'pip', 'pip3', 'python', 'python3',
    'bash', 'zsh', 'fish', 'sh', 'cmd', 'powershell', 'pwsh',
    'docker', 'kubectl', 'gh',
    // 键盘键名（修饰键/导航键，UI 上通常保留英文）
    'tab', 'enter', 'escape', 'esc', 'backspace', 'space', 'spacebar',
    'shift', 'ctrl', 'control', 'meta', 'alt', 'option', 'command', 'cmd',
    'capslock', 'caps lock', 'numlock', 'num lock',
    'arrowup', 'arrowdown', 'arrowleft', 'arrowright',
    'pageup', 'pagedown', 'page up', 'page down',
    // 技术缩写（独立整词）
    'url', 'uri', 'mcp', 'api', 'json', 'xml', 'html', 'css',
    'http', 'https', 'ssh', 'ftp', 'ssl', 'tls', 'jwt', 'oauth',
    'uuid', 'guid', 'cli', 'tui', 'ipc', 'rpc', 'sdk',
    'utf', 'ascii', 'unicode', 'yaml', 'toml', 'csv',
    'ios', 'macos', 'linux', 'windows', 'win32', 'darwin',
    // JS/Node 调试输出前缀（util.inspect / Buffer.toString）
    '<buffer', '[object object]', '[object null]', '[function',
]);

/** 快捷键形态：⌘D、⌘ Esc、Ctrl+Esc、Alt+Y、Shift+A */
function isShortcutToken(v) {
    if (v.includes('⌘')) return /^⌘\s*[A-Za-z0-9]{1,12}$/.test(v);
    if (!/[+\-]/.test(v)) return false;
    const parts = v.split(/[+\-]/).map((p) => p.trim()).filter(Boolean);
    if (parts.length < 2) return false;
    return parts.every((p, i) => (i < parts.length - 1
        ? /^(?:ctrl|cmd|command|alt|shift|option|meta)$/i.test(p)
        : /^[A-Za-z0-9]{1,12}$/.test(p)));
}

/**
 * 标记/占位形态：方括号短标记、圆括号缩写、键位+波浪号。
 * [N] [Ww] [Image] [REDACTED] (MCP) (none) Q~ —— 不是待翻译文案。
 */
function isMarkerToken(v) {
    if (/^\[[A-Za-z0-9]{1,16}\]$/.test(v)) return true;       // [N] [Ww] [Image]
    if (/^\([A-Za-z0-9]{1,16}\)$/.test(v)) return true;       // (MCP) (none) (1M)
    if (/^[A-Za-z]~$/.test(v)) return true;                   // Q~
    if (/^\[[^\]]{1,24}\]$/.test(v)) return true;             // [REDACTED] 等
    return false;
}

/**
 * 静态整词是否应丢弃。返回 ignore reason 或 null。
 * - blacklist-token：命令/键名/技术缩写
 * - shortcut：快捷键组合
 * - marker：方括号/圆括号标记、键位+波浪号（[N] (MCP) Q~）
 * - pure-connective：纯连接词碎片（and/on/of…）——应留在整句正则里，不单出静态条
 * decisions.json 显式 translate 可覆盖（在 staticRoute 里先查决策）。
 */
function staticDropReason(value) {
    if (typeof value !== 'string') return null;
    const t = value.trim();
    if (!t) return null;
    if (TOKEN_BLACKLIST.has(t.toLowerCase())) return 'blacklist-token';
    if (isShortcutToken(t)) return 'shortcut';
    if (isMarkerToken(t)) return 'marker';
    // 整词就是一个连接词（含 " and" / " for " 等带空白碎片）
    if (t.split(/\s+/).length === 1 && CONNECTIVE_WORD.test(t)) return 'pure-connective';
    return null;
}

/** 合并写入自动决策（不覆盖已有决策） */
function saveAutoDecisions(entries) {
    let existing = { decisions: {} };
    if (fs.existsSync(DECISIONS_PATH)) {
        try {
            existing = JSON.parse(fs.readFileSync(DECISIONS_PATH, 'utf8'));
        } catch (e) {
            console.error(`⚠ decisions.json 解析失败，自动决策未写入: ${e.message}`);
            return 0;
        }
    }
    const merged = { ...(existing.decisions || {}) };
    let added = 0;
    for (const [key, entry] of Object.entries(entries)) {
        if (!key || merged[key]) continue;
        merged[key] = entry;
        added++;
    }
    fs.writeFileSync(DECISIONS_PATH, JSON.stringify({
        version: 1,
        updatedAt: todayStr(),
        note: existing.note || '唯一的人工决策来源。action=translate|ignore；logic=internal|boundary|protocol。action=translate 且已有译文才会进入 built-in.js。',
        decisions: merged,
    }, null, 2) + '\n');
    return added;
}

/** 收集字符串字面量的位置角色（compare / key / ipc / member-prop / code …） */
function collectLiteralRoles(ast) {
    const literals = [];
    function walk(node, role) {
        if (!node || typeof node !== 'object') return;
        if (!node.type) { if (node.expression) walk(node.expression, role); return; }
        if (node.type === 'StringLiteral') {
            literals.push({ start: node.span.start, end: node.span.end, value: node.value, role });
        }
        if (node.type === 'BinaryExpression' && CMP_OPS.has(node.operator)) {
            walk(node.left, 'compare');
            walk(node.right, 'compare');
            return;
        }
        if (node.type === 'SwitchCase') {
            if (node.test) walk(node.test, 'compare');
            for (const s of node.stmts || []) walk(s, 'stmt');
            return;
        }
        if (node.type === 'KeyValueProperty') {
            if (node.key && node.key.type === 'StringLiteral') {
                literals.push({ start: node.key.span.start, end: node.key.span.end, value: node.key.value, role: 'key' });
            }
            walk(node.value, 'prop-value');
            return;
        }
        if (node.type === 'MemberExpression') {
            walk(node.object, 'member-obj');
            if (node.computed && node.property) walk(node.property, 'member-prop');
            return;
        }
        if (node.type === 'CallExpression') {
            const callee = node.callee;
            const name = callee && callee.type === 'Identifier' ? callee.value : null;
            walk(callee, 'callee');
            const argRole = IPC_CALLS.has(name) ? 'ipc' : 'call-arg';
            for (const a of node.arguments || []) walk(a, argRole);
            return;
        }
        for (const k of Object.keys(node)) {
            if (k === 'span' || k === 'loc') continue;
            const v = node[k];
            if (Array.isArray(v)) v.forEach((x) => walk(x, role));
            else if (v && typeof v === 'object') walk(v, role);
        }
    }
    walk(ast, 'code');
    return literals.sort((a, b) => a.start - b.start);
}

/** 收集 AST 中所有字符串字面量节点（全量对账用，独立于提取流程） */
function collectStringLiteralNodes(ast) {
    const out = [];
    (function walk(node) {
        if (!node || typeof node !== 'object') return;
        if (!node.type) {
            if (node.expression) walk(node.expression);
            if (node.arguments) walk(node.arguments);
            return;
        }
        if (node.type === 'StringLiteral') out.push(node);
        for (const k of Object.keys(node)) {
            if (k === 'span' || k === 'loc') continue;
            const v = node[k];
            if (Array.isArray(v)) v.forEach(walk);
            else if (v && typeof v === 'object') walk(v);
        }
    })(ast);
    return out;
}

// ---------- 作用域（常量引用解析用） ----------

class Scope {
    constructor(parent) {
        this.parent = parent;
        this.bindings = new Map(); // name -> { defs: Node[] }
    }

    lookup(name) {
        let scope = this;
        while (scope) {
            const binding = scope.bindings.get(name);
            if (binding) return binding;
            scope = scope.parent;
        }
        return null;
    }

    define(name, def) {
        if (!name) return;
        let binding = this.bindings.get(name);
        if (!binding) {
            binding = { defs: [] };
            this.bindings.set(name, binding);
        }
        if (def) binding.defs.push(def);
    }

    defineFunction(name, fnNode) {
        if (!name) return;
        let binding = this.bindings.get(name);
        if (!binding) {
            binding = { defs: [] };
            this.bindings.set(name, binding);
        }
        binding.fn = fnNode;
    }
}

// ---------- 主提取逻辑 ----------

class Extractor {
    constructor(source) {
        this.src = source;
        this.byteStart = buildByteMap(source);
        this.codeNodes = new Set(); // 逻辑上下文中的节点（不翻译）
        this.captured = new Set(); // 已被某条候选收编的顶层节点（避免重复）
        this.resolving = new Set(); // 正在解析的常量定义节点（防循环引用）
        this.resolvingFunctions = new Set(); // 正在追踪返回值的函数（防递归）
        this.tracedReturns = new Set(); // 已追踪过返回值的函数（避免重复遍历）
        this.walkedContainers = new Set(); // 已按 display 上下文展开过的对象/数组（避免重复遍历）
        this.componentFunctions = new Set(); // 自身包含元素构造的函数 = UI 组件
        this.nodeScope = null; // 每个 AST 节点所在的作用域（buildScopes 填充）
        this.static = []; // { original, value, context }
        this.dynamic = []; // { regex, flags, hits, segments, context, span, excerpt }
        // 被复合结构（混合数组/拼接链）收编的字符串叶子。
        // 复合规则生成失败或不被采纳时，由主流程提升为独立候选——
        // 叶子永远不会因为父结构失败而消失。
        this.grouped = []; // { original, value, context, span, groupedBy }
        this.leafNodes = new Set();
        // 所有被提取流程"看见过"的字符串字面量。没进这个集合、也没被收编/标代码的
        // 字面量 = 结构漏网，主流程会兜底成中性候选，不允许静默消失。
        this.visited = new Set();
        this.elementCalls = 0; // 识别出的元素构造调用数（渲染树重建规模）
        this.constantRefs = 0; // 显示位置通过常量引用解析命中的次数
        this.markCode = (n) => this.codeNodes.add(n);
    }

    // ---------- 作用域构建（常量引用解析的基础） ----------

    paramPattern(param) {
        return param && param.type === 'Parameter' ? param.pat : param;
    }

    collectPatternNames(pat, out = []) {
        if (!pat) return out;
        switch (pat.type) {
            case 'Identifier':
                out.push(pat.value);
                break;
            case 'AssignmentPattern':
                this.collectPatternNames(pat.left, out);
                break;
            case 'RestElement':
                this.collectPatternNames(pat.argument, out);
                break;
            case 'ArrayPattern':
                for (const e of pat.elements || []) this.collectPatternNames(e, out);
                break;
            case 'ObjectPattern':
                for (const p of pat.properties || []) {
                    if (p.type === 'KeyValuePatternProperty') this.collectPatternNames(p.value, out);
                    else if (p.type === 'AssignmentPatternProperty') out.push(p.key && p.key.value);
                    else if (p.type === 'RestElement') this.collectPatternNames(p.argument, out);
                }
                break;
        }
        return out;
    }

    bindParam(param, scope) {
        const pat = this.paramPattern(param);
        if (!pat) return;
        if (pat.type === 'Identifier') {
            scope.define(pat.value, null);
        } else if (pat.type === 'AssignmentPattern' && pat.left && pat.left.type === 'Identifier') {
            scope.define(pat.left.value, pat.right || null);
        } else {
            for (const name of this.collectPatternNames(pat)) scope.define(name, null);
        }
    }

    /** 构建作用域树：槽位绑定 + 每个节点的所属作用域 */
    buildScopes(root) {
        this.nodeScope = new Map();
        const moduleScope = new Scope(null);
        this.walkScopes(root, moduleScope, moduleScope);
        this.markComponentFunctions(root);
    }

    /**
     * 标记 UI 组件函数：只在 return 位置（或箭头函数表达式体）创建元素节点。
     * 组件体内的字符串大多是状态消息/回调文案；系统提示词逻辑不在组件里。
     * 用 return 位置而不是函数体任意位置，避免把大量辅助函数误判为组件。
     */
    markComponentFunctions(root) {
        this.componentFunctions = new Set();
        const isFn = (n) => n.type === 'FunctionDeclaration' ||
            n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression';
        const containsElementCall = (expr) => {
            const stack = [expr];
            while (stack.length) {
                const n = stack.pop();
                if (!n || typeof n !== 'object') continue;
                if (!n.type) {
                    if (n.expression) stack.push(n.expression);
                    if (n.arguments) stack.push(n.arguments);
                    continue;
                }
                if (isFn(n)) continue; // 不穿透嵌套函数
                if (n.type === 'CallExpression') {
                    const args = n.arguments || [];
                    const first = args[0] && (args[0].expression ?? args[0]);
                    if (first && first.type === 'StringLiteral' && ELEMENT_TAGS.has(first.value)) return true;
                }
                for (const k of Object.keys(n)) {
                    if (k === 'span') continue;
                    const v = n[k];
                    if (Array.isArray(v)) stack.push(...v);
                    else if (v && typeof v === 'object') stack.push(v);
                }
            }
            return false;
        };
        const visit = (n, currentFn) => {
            if (!n || typeof n !== 'object') return;
            if (!n.type) {
                if (n.expression) visit(n.expression, currentFn);
                if (n.arguments) visit(n.arguments, currentFn);
                return;
            }
            if (isFn(n)) {
                currentFn = n;
                if (n.type === 'ArrowFunctionExpression' &&
                    n.body && n.body.type !== 'FunctionBody' && n.body.type !== 'BlockStatement' &&
                    containsElementCall(n.body)) {
                    this.componentFunctions.add(n);
                }
            } else if (n.type === 'ReturnStatement' && currentFn && containsElementCall(n.argument)) {
                this.componentFunctions.add(currentFn);
            }
            for (const k of Object.keys(n)) {
                if (k === 'span') continue;
                const v = n[k];
                if (Array.isArray(v)) for (const x of v) visit(x, currentFn);
                else if (v && typeof v === 'object') visit(v, currentFn);
            }
        };
        visit(root, null);
    }

    walkScopes(node, scope, fnScope) {
        if (!node || typeof node !== 'object') return;
        // SWC 的 Argument / 元素包装对象没有 type
        if (!node.type) {
            if (node.expression) this.walkScopes(node.expression, scope, fnScope);
            return;
        }
        this.nodeScope.set(node, scope);

        switch (node.type) {
            case 'FunctionDeclaration':
            case 'FunctionExpression':
            case 'ArrowFunctionExpression': {
                const inner = new Scope(scope);
                if (node.type === 'FunctionDeclaration' && node.identifier) {
                    scope.defineFunction(node.identifier.value, node); // 记录函数定义，供显示位置追踪返回值
                }
                if (node.type === 'FunctionExpression' && node.identifier) {
                    inner.define(node.identifier.value, null);
                }
                for (const p of node.params || []) this.bindParam(p, inner);
                if (node.body) this.walkScopes(node.body, inner, inner);
                return;
            }
            case 'ClassMethod': {
                const inner = new Scope(scope);
                const fn = node.function || {};
                for (const p of fn.params || []) this.bindParam(p, inner);
                if (fn.body) this.walkScopes(fn.body, inner, inner);
                return;
            }
            case 'FunctionBody':
            case 'BlockStatement': {
                const inner = new Scope(scope);
                for (const st of node.stmts || []) this.walkScopes(st, inner, fnScope);
                return;
            }
            case 'VariableDeclaration': {
                const target = node.kind === 'var' ? fnScope : scope;
                for (const d of node.declarations || []) {
                    if (!d) continue;
                    if (d.id && d.id.type === 'Identifier') {
                        target.define(d.id.value, d.init || null);
                    } else if (d.id) {
                        // 解构声明只登记名字（用于遮蔽），不解析初始化对象
                        for (const name of this.collectPatternNames(d.id)) target.define(name, null);
                    }
                    if (d.init) this.walkScopes(d.init, scope, fnScope);
                }
                return;
            }
            case 'AssignmentExpression': {
                if (node.left && node.left.type === 'Identifier' && node.right) {
                    const binding = scope.lookup(node.left.value);
                    if (binding) binding.defs.push(node.right);
                }
                this.walkScopes(node.right, scope, fnScope);
                return;
            }
            case 'ForStatement':
            case 'ForInStatement':
            case 'ForOfStatement': {
                // let/const 循环变量只在循环内可见
                const inner = new Scope(scope);
                for (const k of Object.keys(node)) {
                    if (k === 'span') continue;
                    const v = node[k];
                    if (Array.isArray(v)) for (const x of v) this.walkScopes(x, inner, fnScope);
                    else if (v && typeof v === 'object') this.walkScopes(v, inner, fnScope);
                }
                return;
            }
            case 'SwitchStatement': {
                const inner = new Scope(scope);
                for (const k of Object.keys(node)) {
                    if (k === 'span') continue;
                    const v = node[k];
                    if (Array.isArray(v)) for (const x of v) this.walkScopes(x, inner, fnScope);
                    else if (v && typeof v === 'object') this.walkScopes(v, inner, fnScope);
                }
                return;
            }
            case 'CatchClause': {
                const inner = new Scope(scope);
                for (const name of this.collectPatternNames(node.param)) inner.define(name, null);
                if (node.body) this.walkScopes(node.body, inner, fnScope);
                return;
            }
            case 'ClassDeclaration':
            case 'ClassExpression': {
                const inner = node.type === 'ClassExpression' ? new Scope(scope) : scope;
                if (node.identifier) inner.define(node.identifier.value, null);
                for (const k of Object.keys(node)) {
                    if (k === 'span' || k === 'identifier') continue;
                    const v = node[k];
                    if (Array.isArray(v)) for (const x of v) this.walkScopes(x, inner, fnScope);
                    else if (v && typeof v === 'object') this.walkScopes(v, inner, fnScope);
                }
                return;
            }
            case 'ImportDeclaration': {
                for (const s of node.specifiers || []) {
                    if (s.local && s.local.value) scope.define(s.local.value, null);
                }
                return;
            }
        }

        for (const k of Object.keys(node)) {
            if (k === 'span') continue;
            const v = node[k];
            if (Array.isArray(v)) for (const x of v) this.walkScopes(x, scope, fnScope);
            else if (v && typeof v === 'object') this.walkScopes(v, scope, fnScope);
        }
    }

    // ---------- 常量引用解析 ----------

    lookupBinding(idNode) {
        if (!this.nodeScope) return null;
        let scope = this.nodeScope.get(idNode);
        while (scope) {
            const binding = scope.bindings.get(idNode.value);
            if (binding) return binding;
            scope = scope.parent;
        }
        return null;
    }

    /** 沿作用域链查找标识符的定义（未找到返回 null；空数组表示找到但无初值） */
    lookupDefs(idNode) {
        const binding = this.lookupBinding(idNode);
        return binding ? binding.defs : null;
    }

    /** 解析被调用的函数定义，用于在显示位置追踪其 return 文案 */
    resolveCalleeFunction(callee) {
        if (!callee || callee.type !== 'Identifier') return null;
        const binding = this.lookupBinding(callee);
        if (!binding) return null;
        if (binding.fn) return binding.fn;
        const defs = binding.defs || [];
        if (defs.length === 1 && (defs[0].type === 'FunctionExpression' || defs[0].type === 'ArrowFunctionExpression')) {
            return defs[0];
        }
        return null;
    }

    /** 显示位置调用的函数：把它的 return 表达式按当前 UI 上下文重新解析 */
    traceFunctionReturns(fn, ctx) {
        if (!fn || this.resolvingFunctions.has(fn) || this.tracedReturns.has(fn)) return;
        this.tracedReturns.add(fn);
        this.resolvingFunctions.add(fn);
        try {
            if (fn.type === 'ArrowFunctionExpression' &&
                fn.body && fn.body.type !== 'FunctionBody' && fn.body.type !== 'BlockStatement') {
                this.walk(fn.body, fn, ctx);
                return;
            }
            const stack = [fn.body];
            while (stack.length) {
                const n = stack.pop();
                if (!n || typeof n !== 'object') continue;
                if (!n.type) {
                    if (n.expression) stack.push(n.expression);
                    if (n.arguments) stack.push(n.arguments);
                    continue;
                }
                if (n !== fn.body &&
                    (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression')) {
                    continue; // 不穿透嵌套函数
                }
                if (n.type === 'ReturnStatement') {
                    if (n.argument) this.walk(n.argument, n, ctx);
                    continue;
                }
                for (const k of Object.keys(n)) {
                    if (k === 'span') continue;
                    const v = n[k];
                    if (Array.isArray(v)) stack.push(...v);
                    else if (v && typeof v === 'object') stack.push(v);
                }
            }
        } finally {
            this.resolvingFunctions.delete(fn);
        }
    }

    /** 带循环保护地按新的上下文重新访问常量定义节点 */
    walkResolved(defNode, parent, ctx) {
        if (!defNode || this.resolving.has(defNode)) return;
        if (ctx && ctx.display &&
            (defNode.type === 'ObjectExpression' || defNode.type === 'ArrayExpression') &&
            this.walkedContainers.has(defNode)) return;
        this.resolving.add(defNode);
        if (ctx && ctx.display &&
            (defNode.type === 'ObjectExpression' || defNode.type === 'ArrayExpression')) {
            this.walkedContainers.add(defNode);
        }
        try {
            this.walk(defNode, parent, ctx);
        } finally {
            this.resolving.delete(defNode);
        }
    }

    /**
     * 把表达式解析到它指向的字面量/对象节点：
     *   const s = "text";  description: s        → "text"
     *   const cfg = { label: "Name" };  cfg.label → "Name"
     * 只在唯一确定的情况下解析；多定义/循环引用返回 null。
     */
    resolveValueNode(expr, depth = 0) {
        if (!expr || depth > 8) return null;
        if (expr.type === 'Identifier') {
            const defs = this.lookupDefs(expr);
            if (!defs || defs.length !== 1) return null;
            return this.resolveValueNode(defs[0], depth + 1);
        }
        if (expr.type === 'MemberExpression' && !expr.computed) {
            const obj = this.resolveValueNode(expr.object, depth + 1);
            if (!obj || obj.type !== 'ObjectExpression') return null;
            const key = expr.property && (expr.property.value ?? expr.property.name);
            for (const p of obj.properties || []) {
                if (p.type !== 'KeyValueProperty') continue;
                const k = p.key && (p.key.value ?? p.key.name);
                if (k === key) return this.resolveValueNode(p.value, depth + 1);
            }
            return null;
        }
        return expr;
    }

    /** 元素/组件调用的 props 实参：允许传一个指向对象字面量的变量 */
    resolvePropsValue(expr) {
        const resolved = this.resolveValueNode(expr);
        if (resolved && resolved !== expr) this.constantRefs++;
        return resolved || expr;
    }

    /** 解析目标是对象/数组时，按 UI 容器展开（配置对象里的兄弟字段也应视为文案来源） */
    containerCtx(target, ctx) {
        if (target && (target.type === 'ObjectExpression' || target.type === 'ArrayExpression')) {
            return { display: true, prop: ctx.prop, uiContainer: true, soft: true };
        }
        return ctx;
    }

    toChar(span) {
        // SWC span 是 1-based 的 UTF-8 字节偏移，映射到 char 索引前需要 -1
        return {
            start: byteToChar(this.byteStart, Math.max(0, span.start - 1)),
            end: byteToChar(this.byteStart, Math.max(0, span.end - 1)),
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
            if (!n || typeof n !== 'object') continue;
            // SWC 的 CallExpression 实参是 { spread, expression } 包装对象，没有 type
            if (!n.type) {
                if (n.expression) stack.push(n.expression);
                continue;
            }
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

    /** 第二个实参是否是 Object.assign(...)（webview 里常见：Ee("svg", Object.assign({...}, n))） */
    isObjectAssignCall(expr) {
        return expr && expr.type === 'CallExpression' &&
            expr.callee && expr.callee.type === 'MemberExpression' &&
            this.calleeName(expr.callee) === 'assign' &&
            expr.callee.object && (expr.callee.object.value || expr.callee.object.name) === 'Object';
    }

    /**
     * 识别元素构造调用并重建渲染树语义：
     *   d("div", { children: "文案", className: ... }, "更多文案")
     *   Ee("svg", Object.assign({...}, props), Ee("title", { id }, child))
     *
     * - 标签名本身永远不翻译
     * - props 只按 UI_PROPS 判定文案；其余 key 不继承外层 display
     * - props 之后的 children 实参：文本容器标签下是文案，图形容器下是代码
     *
     * @returns {boolean} 是否按元素调用处理
     */
    handleElementCall(node) {
        const args = (node.arguments || []).map((a) => a.expression ?? a);
        const first = args[0];
        if (!first || first.type !== 'StringLiteral' || !ELEMENT_TAGS.has(first.value)) return false;

        // 必须带 props 形态的第二实参，避免把 querySelector("span") / closest("li")
        // 这类“首参也是标签串”的 DOM 方法误判为元素构造。
        // props 允许通过变量传入：d("div", propsVar)
        const second = this.resolvePropsValue(args[1]);
        const hasProps = args.length >= 2 && second && (
            second.type === 'ObjectExpression' ||
            second.type === 'NullLiteral' ||
            this.isObjectAssignCall(second)
        );
        if (!hasProps) return false;

        const tag = first.value;
        const textChildren = TEXT_TAGS.has(tag);
        this.elementCalls++;
        this.markCode(first); // 标签名是代码
        this.captured.add(first);

        // props 携带标签信息：决定 props.children 是否可能是文案
        const propsCtx = { tag, textChildren, uiContainer: true };
        if (second.type === 'ObjectExpression') {
            this.walk(second, node, propsCtx);
        } else if (this.isObjectAssignCall(second)) {
            // Ee("svg", Object.assign({...}, props))：逐个实参按 props 上下文走
            for (const a of second.arguments || []) {
                this.walk(a.expression ?? a, second, propsCtx);
            }
        }

        for (let i = 2; i < args.length; i++) {
            // children 实参可以是字符串/数组/嵌套元素。
            // 图形容器的直接字符串不是文案；但嵌套元素（svg 里的 <title>/foreignObject）
            // 仍按自己的标签重建，不能整棵标代码。
            if (textChildren) {
                this.walk(args[i], node, { display: true, prop: 'children' });
            } else if (args[i].type === 'StringLiteral' || args[i].type === 'TemplateLiteral') {
                this.markCode(args[i]);
            } else {
                this.walk(args[i], node, {});
            }
        }
        return true;
    }

    /**
     * 组件调用：d(SomeComponent, {children:"..."}, ...) / g(MyComp, {...})
     * 首参不是标签字符串，但同样是渲染树节点。组件 children 按文案处理，
     * 避免把普通对象里的 children（如 CSS Module 映射表）误判为文案。
     */
    handleComponentCall(node) {
        const args = (node.arguments || []).map((a) => a.expression ?? a);
        const first = args[0];
        if (!first || (first.type !== 'Identifier' && first.type !== 'MemberExpression')) return false;
        // 只认裸别名或显式 createElement，排除 obj.method(handler, {...}, "str") 这类普通方法调用
        const callee = node.callee;
        if (!callee || (callee.type !== 'Identifier' && this.calleeName(callee) !== 'createElement')) return false;

        const second = this.resolvePropsValue(args[1]);
        const hasProps = args.length >= 2 && second && (
            second.type === 'ObjectExpression' ||
            second.type === 'NullLiteral' ||
            this.isObjectAssignCall(second)
        );
        if (!hasProps) return false;

        this.markCode(first);
        const propsCtx = { componentProps: true, textChildren: true, uiContainer: true };
        if (second.type === 'ObjectExpression') {
            this.walk(second, node, propsCtx);
        } else if (this.isObjectAssignCall(second)) {
            for (const a of second.arguments || []) {
                this.walk(a.expression ?? a, second, propsCtx);
            }
        }
        for (let i = 2; i < args.length; i++) {
            this.walk(args[i], node, { display: true, prop: 'children' });
        }
        return true;
    }

    /**
     * 第一遍：标记代码上下文节点，收集显示上下文锚点
     */
    walk(node, parent, ctx) {
        if (!node || typeof node !== 'object') return;
        // SWC 的包装对象（ExprOrSpread 等，如 new Map([[...]]) 的实参）没有 type：
        // 必须穿透到实际表达式，否则 new表达式/数组字面量里的文案整体丢失
        if (!node.type) {
            if (node.expression) this.walk(node.expression, parent, ctx);
            return;
        }
        if (node.type === 'StringLiteral') this.visited.add(node);
        if (ctx && ctx.code) {
            // 代码上下文整棵子树跳过，不再深入寻找 UI 属性
            this.markSubtreeCode(node);
            return;
        }

        switch (node.type) {
            case 'KeyValueProperty': {
                // key 位置是代码；只有 key 本身是 UI 属性时才进入显示上下文
                this.markCode(node.key);
                const keyName = node.key && (node.key.value ?? node.key.name);
                if (isCodePropKey(keyName)) {
                    // id/class/SVG 属性等结构性属性：值整棵子树跳过，永不作为文案候选
                    this.markSubtreeCode(node.value);
                    return;
                }
                // 显示上下文不向下继承：非 UI 属性的值回到中性，避免
                // `children: d("svg", {d:"M..."})` 里的 SVG 属性被当成 children 文案
                let childCtx;
                if (UI_PROPS.has(keyName)) {
                    if (keyName === 'children') {
                        // 只有元素/组件 props、且标签是文本容器时，children 才是文案。
                        // 普通对象（如 CSS Module 的 {children:"children_x1y2z"}）直接跳过；
                        // 图形容器（svg/path）和代码标签（code/pre）同样跳过。
                        if (ctx.componentProps || (ctx.tag && ctx.textChildren)) {
                            childCtx = { display: true, prop: keyName };
                        } else if (ctx.tag) {
                            childCtx = { code: true };
                        } else {
                            childCtx = { display: false };
                        }
                    } else {
                        childCtx = { display: true, prop: keyName };
                    }
                } else if (SOFT_UI_KEYS.has(keyName)) {
                    // 配置对象/组件自定义 props 的文案 key：对象常经参数流动，
                    // 静态追不到引用，按 soft 语义升级（内容由 isProseLike 把关）
                    childCtx = { display: true, prop: keyName, soft: true, uiContainer: true };
                } else if (ctx.uiContainer) {
                    // UI 容器里的非标准 key（组件自定义 props / 配置对象字段）：
                    // 保守地按“像人话”判定，避免把 variant:"primary" 这类枚举当成文案
                    childCtx = { display: true, prop: keyName, uiContainer: true, soft: true };
                } else {
                    childCtx = ctx.display ? { display: false, prop: ctx.prop } : ctx;
                }
                this.walk(node.key, node, { code: true });
                this.walk(node.value, node, childCtx);
                return;
            }
            case 'MemberExpression': {
                // 显示位置的 cfg.label / configs.name.placeholder → 解析到常量字面量
                if (ctx.display) {
                    const target = this.resolveValueNode(node);
                    if (target &&
                        target.type !== 'FunctionDeclaration' &&
                        target.type !== 'FunctionExpression' &&
                        target.type !== 'ArrowFunctionExpression') {
                        this.constantRefs++;
                        this.markCode(node.property);
                        // cfg.label 在 UI 位置出现 → 整个 cfg（或 cfg.name 子对象）视为 UI 容器，
                        // 兄弟字段 help/empty 等一并纳入；提示词对象通常没有这种显示成员。
                        const root = this.resolveValueNode(node.object);
                        const container = root && (root.type === 'ObjectExpression' || root.type === 'ArrayExpression')
                            ? root
                            : target;
                        this.walkResolved(container, node, this.containerCtx(container, ctx));
                        return;
                    }
                }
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
            case 'FunctionDeclaration':
            case 'FunctionExpression':
            case 'ArrowFunctionExpression': {
                const fnCtx = this.componentFunctions.has(node)
                    ? { display: true, uiContainer: true, soft: true, prop: 'component' }
                    : ctx;
                for (const p of node.params || []) this.walk(p, node, fnCtx);
                this.walk(node.body, node, fnCtx);
                return;
            }
            case 'CallExpression': {
                this.markCode(node.callee);
                // IIFE (() => {...})()：callee 是包着函数的括号表达式。
                // 主 walk 默认不进 callee，neutralPass 又因 markCode 跳过整棵——
                // 函数体里的 return 文案（如 placeholder 计算）会漏成叶子对账兜底的 neutral。
                // 这里显式按当前 ctx 走进函数体，让 handleString / 常量升级能生效。
                if (node.callee.type === 'ParenthesisExpression') {
                    const inner = node.callee.expression;
                    if (inner && (inner.type === 'ArrowFunctionExpression' ||
                        inner.type === 'FunctionExpression')) {
                        this.walk(inner, node, ctx);
                    }
                }
                // receiver 下钻：[{label:"Move up"}].flat() 这类"字面量.方法"的
                // receiver 里可能就有文案（label/children 等锚点会命中）。
                // 用中性上下文走一遍：有锚点的进目录，其余进分诊清单。
                if (node.callee.type === 'MemberExpression' && node.callee.object) {
                    this.walk(node.callee.object, node, {});
                }
                const name = this.calleeName(node.callee);
                if (IPC_CALLS.has(name)) {
                    // IPC 参数子树整体标记为代码
                    for (const a of node.arguments || []) {
                        this.markSubtreeCode(a.expression ?? a);
                    }
                    return;
                }
                // 元素构造调用：按“首参是标签 + props 对象”的形状识别，
                // 不依赖 minified 后的构造器名（d/g/Ee/createElement 都适用）
                if (this.handleElementCall(node)) return;
                if (node.callee && node.callee.type === 'MemberExpression' && CODE_METHODS.has(name)) {
                    // e.indexOf("Line |") / s.replace("Auth","auth")：参数是代码标记
                    //（receiver 已在上方统一下钻）
                    for (const a of node.arguments || []) this.markSubtreeCode(a.expression ?? a);
                    return;
                }
                if (UI_CALLS.has(name)) {
                    for (const a of node.arguments || []) {
                        // uiCall 标记：showNotification(i(a||"another session")) 这类
                        // 参数内部的辅助调用仍属于文案上下文
                        this.walk(a.expression ?? a, node, { ...ctx, display: true, prop: name, uiCall: true });
                    }
                    return;
                }
                if (this.handleComponentCall(node)) return;
                // 显示位置调用的 helper：它的 return 文案也属于 UI。
                // 但 return 常是语句片段（"now"/"done"），用 soft 语义避免拆句碎片与代码值。
                if (ctx.display) {
                    this.traceFunctionReturns(this.resolveCalleeFunction(node.callee), { ...ctx, soft: true });
                }
                // 显示上下文不向普通函数调用参数继承：children 里的 icon("CaretRight")、
                // replace("Auth","auth") 等参数是代码值。但 UI 调用参数链内部（uiCall）例外。
                let argCtx = ctx;
                if (ctx.display && !ctx.uiCall) {
                    // UI 容器内部的辅助调用（如保存成功后的回调 X("Hook saved")）
                    // 仍属于文案上下文；普通 children 里的 icon("X") 则重置。
                    argCtx = ctx.uiContainer
                        ? { display: true, prop: ctx.prop, uiContainer: true, soft: true }
                        : { display: false, prop: ctx.prop };
                }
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
            case 'Identifier': {
                // 显示位置引用的常量：description: oHe / children: titleVar
                if (ctx.display) {
                    const defs = this.lookupDefs(node);
                    if (defs && defs.length) {
                        this.constantRefs += defs.length;
                        for (const def of defs) {
                            // 引用到函数本身时不展开函数体（只在调用点通过 return 追踪）
                            if (def.type === 'FunctionDeclaration' || def.type === 'FunctionExpression' || def.type === 'ArrowFunctionExpression') continue;
                            this.walkResolved(def, node, this.containerCtx(def, ctx));
                        }
                    }
                }
                return;
            }
            case 'SpreadElement': {
                // props 展开：d(Comp, {...cfg}) / children:[...items]
                if (ctx.display || ctx.uiContainer) {
                    const target = this.resolveValueNode(node.arguments);
                    if (target && (target.type === 'ObjectExpression' || target.type === 'ArrayExpression')) {
                        this.walkResolved(target, node, this.containerCtx(target, ctx));
                        return;
                    }
                }
                this.walk(node.arguments, node, ctx);
                return;
            }
            case 'ArrayExpression': {
                // children:[图标, "文案", x, "文案2"] —— 混合数组整体作为动态候选
                if (ctx.display) {
                    this.handleMixedArray(node, ctx);
                    // 同时下钻非字符串元素：children 数组里的嵌套元素仍需重建，
                    // 否则 d("span",{children:"..."}) 这类元素会被整个漏掉
                    for (const el of node.elements || []) {
                        if (!el) continue;
                        const e = el.expression ?? el;
                        if (e.type !== 'StringLiteral') this.walk(e, node, ctx);
                    }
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
        this.visited.add(node);
        const context = this.textContext(node.value, ctx);
        if (!context) return;

        if (this.captured.has(node)) {
            // 已收录：若本次是显示上下文、原为 neutral，就地升级。
            // 典型：kr=(()=>{return"Queue…"}) 先被中性扫到，之后 children:kr 才解析到 UI 位置。
            if (context.startsWith('prop:')) {
                const start = node.span.start;
                for (const s of this.static) {
                    if (s.span && s.span[0] === start && s.context === 'neutral') {
                        s.context = context;
                        break;
                    }
                }
            }
            return;
        }
        // 只有真正入选项才标记 captured；否则后续常量解析仍可把它升级为 display
        this.captured.add(node);
        this.static.push({
            original: node.raw, // 原始字节（含引号和转义），与现有 translator 的替换形态一致
            value: node.value,
            chinese: '',
            context,
            span: [node.span.start, node.span.end],
        });
    }

    /** 字符串在给定上下文中的显示角色（null = 不是文案） */
    textContext(value, ctx) {
        if (ctx.display) {
            if (ctx.soft) return (isProseLike(value) && isSoftText(value)) ? `prop:${ctx.prop}` : null;
            return (isTranslatableText(value) && !isSystemPromptText(value)) ? `prop:${ctx.prop}` : null;
        }
        return ctx.soft ? null : (isProseLike(value) ? 'neutral' : null);
    }

    /**
     * 复合结构里的字符串叶子：单独登记，但不直接进入 static。
     * 父规则（整句动态正则）被采纳时保持沉默；父规则失败/被忽略时由主流程提升，
     * 从结构上杜绝“父失败 → 叶子消失”。
     */
    registerGroupedLeaf(node, ctx, parent) {
        if (!node || node.type !== 'StringLiteral') return;
        if (this.leafNodes.has(node)) return;
        const context = this.textContext(node.value, ctx);
        if (!context) return;
        this.leafNodes.add(node);
        this.grouped.push({
            original: node.raw,
            value: node.value,
            chinese: '',
            context,
            span: [node.span.start, node.span.end],
            groupedBy: parent,
        });
    }

    // ---- 模板字面量 → 正则候选 ----

    handleTemplate(node, ctx) {
        const quasis = node.quasis || [];
        const exprs = node.expressions || [];
        if (this.captured.has(node)) return;
        if (exprs.length === 0) {
            // 无占位符，按静态处理
            const value = quasis.map((q) => q.cooked).join('');
            const context = this.textContext(value, ctx);
            if (!context) return;
            this.captured.add(node);
            this.static.push({ original: '`' + quasis.map((q) => q.raw).join('') + '`', value, chinese: '', context, span: [node.span.start, node.span.end] });
            return;
        }
        // 占位符表达式永远下钻（无论本模板最终是否成为候选）：
        // ${...} 里的三元分支、嵌套模板、常量引用都可能含文案，
        // 早退路径若不遍历会把这些内容整体吞掉（如 aria-label 模板里的 "New file"）。
        const phCtx = ctx.display ? { ...ctx, display: true } : {};
        for (const e of exprs) this.walk(e, node, phCtx);
        // 有占位符且首段是文案形态才生成（避免 `a${b}c` 这类纯代码模板）
        const firstText = (quasis.find((q) => q.cooked && q.cooked.trim()) || {}).cooked || '';
        const isDisplay = ctx.display
            ? (!ctx.soft || isProseLike(firstText))
            : isProseLike(firstText);
        if (!isDisplay) return;
        if (!hasMeaningfulStatic(quasis.map((q) => q.cooked))) return;
        if (ctx.soft && !isSoftText(quasis.map((q) => q.cooked).join(''))) return;

        this.captured.add(node);
        const segs = [];
        let pattern = '`';
        for (let i = 0; i < quasis.length; i++) {
            pattern += escRegex(quasis[i].raw);
            segs.push({ type: 'static', text: quasis[i].cooked });
            if (i < exprs.length) {
                // 源码形态固定为 ${...}，整段捕获即可（$1 = "${...}"）
                pattern += PH_TMPL;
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
        // 下钻其余非字符串部分（防止内部还有漏网节点）
        for (const p of parts) {
            if (p.type !== 'StringLiteral') this.walk(p, top, ctx);
        }

        const strParts = parts.filter((p) => p.type === 'StringLiteral');
        const dynParts = parts.filter((p) => p.type !== 'StringLiteral');
        if (strParts.length < 2 || dynParts.length === 0) return;
        const firstText = strParts.map((p) => p.value).join(' ');
        const displayOk = ctx.display
            ? (!ctx.soft || isProseLike(firstText))
            : isProseLike(firstText);
        if (!displayOk) return;
        if (!hasMeaningfulStatic(strParts.map((p) => p.value))) return;
        if (ctx.soft && !isSoftText(strParts.map((p) => p.value).join(''))) return;

        this.captured.add(top);
        const segs = [];
        let pattern = '';
        parts.forEach((p, i) => {
            if (i > 0) pattern += '\\s*\\+\\s*'; // 源码里 + 两侧可能有空白
            if (p.type === 'StringLiteral') {
                pattern += escRegex(p.raw);
                segs.push({ type: 'static', text: p.value });
            } else {
                const isLast = i === parts.length - 1;
                pattern += isLast ? PH_TRAIL : PH_LAZY;
                segs.push({ type: 'ph', expr: p.type });
            }
        });
        this.addDynamic(pattern, segs, ctx, top.span);
        for (const p of strParts) {
            this.visited.add(p);
            this.registerGroupedLeaf(p, ctx, pattern);
        }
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
        // 首元素必须是字符串：否则模式以 ([\s\S]{1,N}?) 开头，没有左侧静态锚点，
        // 会从文件任意位置开始吞（sample 变成垃圾代码）。字符串降级为独立静态条目。
        if (els[0].type !== 'StringLiteral') {
            for (const e of strEls) this.handleString(e, ctx);
            return;
        }
        const firstText = strEls.map((e) => e.value).join(' ');
        const displayOk = ctx.display
            ? (!ctx.soft || isProseLike(firstText))
            : isProseLike(firstText);
        if (!displayOk) return;
        if (!hasMeaningfulStatic(strEls.map((e) => e.value))) return;
        if (ctx.soft && !isSoftText(strEls.map((e) => e.value).join(''))) return;

        const segs = [];
        let pattern = '';
        els.forEach((e, i) => {
            if (i > 0) pattern += ',';
            if (e.type === 'StringLiteral') {
                pattern += escRegex(e.raw);
                segs.push({ type: 'static', text: e.value });
            } else {
                // 元素间以逗号分隔；动态段只占位，靠后面的静态串收口。
                // 末位动态停在 , ] ) 或行尾，避免吞掉数组外内容。
                const isLast = i === els.length - 1;
                pattern += isLast ? PH_TRAIL : PH_LAZY;
                segs.push({ type: 'ph', expr: e.type });
            }
        });

        // 登记字符串叶子：整句正则成功时它们保持沉默；失败/被忽略时由主流程提升。
        this.captured.add(node);
        this.addDynamic(pattern, segs, ctx, node.span);
        for (const e of strEls) {
            this.visited.add(e);
            this.registerGroupedLeaf(e, ctx, pattern);
        }
    }

    // ---- 登记动态候选（延迟校验：去重后再算 hits/sample） ----

    addDynamic(pattern, segments, ctx, span) {
        const riskInfo = classifyRisk(segments);
        this.dynamic.push({
            regex: pattern,
            flags: 'g',
            hits: -1, // 未校验；dynList 去重后由 validateDynamicList 填充
            sample: null,
            compileOk: true,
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
                    this.visited.add(node);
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
 * @returns {active, deprecated, untranslated, expired}
 *   untranslated：历史目录里的空译文条目，交给主流程按决策账本路由到 pending，
 *                 绝不再写回 built-in.js。
 */
function mergeCatalog(existing, staticList, dynList, src, retentionDays, bundleVersion) {
    const active = [];
    const deprecated = [];
    const untranslated = [];
    const expired = [];
    const knownOriginals = new Set();

    for (const rule of existing.translations || []) {
        if (!rule.original) continue;
        knownOriginals.add(rule.original);

        // 空译文条目：不进入发布目录，由主流程决定 pending / 忽略
        if (!rule.chinese) {
            untranslated.push(rule);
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

    return { active, deprecated, untranslated, expired, knownOriginals };
}

/** 单条规则渲染：注释行 + JSON 数据行 */
function renderRule(rule, comments) {
    const lines = comments.map((c) => `        // ${c}`);
    lines.push(`        ${JSON.stringify(rule)},`);
    return lines;
}

/**
 * 渲染 JSON 目录（新格式，与 built-in.js 的 translations 数组同构）。
 * 每条规则：{ original, chinese, context, ...可选 regex/flags/生命周期字段 }
 */
function renderCatalogJson({ existing, active, deprecated, version, bundleVersion }) {
    return JSON.stringify({
        version: version || existing.version || '1.0.0',
        description: existing.description || 'Claude Code 内置汉化规则',
        updatedAt: todayStr(),
        source: `Claude Code ${bundleVersion} webview/index.js`,
        generator: 'scripts/extract-ast.js (@swc/core)',
        translations: [...active, ...deprecated],
    }, null, 2) + '\n';
}

/**
 * 干净识别结果：不合并任何既有译文，chinese 一律为空。
 * 静态：{ original, chinese:"", context }
 * 正则：{ original(=pattern), chinese:"", context, regex, flags, hits, sample(首次命中原原文) }
 */
function renderCleanCatalogJson({ staticList, dynList, version, bundlePath }) {
    const translations = [
        ...staticList.map((s) => ({
            original: s.original,
            chinese: '',
            context: s.context,
        })),
        ...dynList.map((d) => ({
            original: d.regex,
            chinese: '',
            context: d.context,
            regex: true,
            flags: d.flags || 'g',
            hits: d.hits,
            ...(d.sample != null ? { sample: d.sample } : {}),
        })),
    ];
    return JSON.stringify({
        version,
        updatedAt: todayStr(),
        source: bundlePath,
        generator: 'scripts/extract-ast.js (@swc/core)',
        note: '干净识别结果（--clean）：chinese 均为空待填；regex.original 为正则模式，sample 为该模式在源文件中首次命中的原文。已过滤：命令/键名/技术缩写 token、快捷键、纯连接词碎片静态；无强静态锚点的弱正则。',
        counts: {
            total: translations.length,
            static: staticList.length,
            dynamic: dynList.length,
            dynamicWithSample: dynList.filter((d) => d.sample != null).length,
        },
        translations,
    }, null, 2) + '\n';
}

/**
 * 以既有母版为基准精准合并干净识别结果（--merge），禁止整文件重写：
 * - 母版条目在新版本仍识别到 → 原样保留（此前标过期的清除时间戳，恢复生效）
 * - 识别不到 → 首次记录 expireAt=今天、removeAt=expireAt+40 天；已记录的不动
 * - removeAt 已到期（<= 今天）→ 直接删除条目
 * - 新版本新增的候选 → 追加到 translations 末尾
 * 只做上述定点修改后写回：条目顺序、字段顺序、格式与母版一致，diff 仅含实际变更行。
 */
function mergeCleanIntoMaster(masterPath, fresh, bundlePath, version, srcText) {
    const raw = fs.readFileSync(masterPath, 'utf8');
    const master = JSON.parse(raw);
    const today = todayStr();
    const detected = new Set(fresh.translations.map((t) => t.original));
    const known = new Set(master.translations.map((t) => t.original));
    let stamped = 0, cleared = 0, removed = 0, kept = 0, blind = 0, missingKept = 0;

    const merged = [];
    for (const t of master.translations) {
        if (detected.has(t.original)) {
            if (t.expireAt !== undefined || t.removeAt !== undefined) {
                delete t.expireAt;
                delete t.removeAt;
                cleared++;
            } else {
                kept++;
            }
            merged.push(t);
        } else {
            // 存在性兜底（方案A）：候选里没有 ≠ 源码里没有。
            // 静态条目再拿原文去原始源码搜一次——提取器不走访（裸数组词库）、
            // 锚点漂移等"识别盲区"里的条目原文仍在，不标过期；搜不到才算真缺失。
            // 正则条目无法子串反查，维持候选判定。
            const presentInSource = !t.regex && srcText.includes(t.original);
            if (presentInSource) {
                if (t.expireAt !== undefined || t.removeAt !== undefined) {
                    delete t.expireAt;
                    delete t.removeAt;
                    cleared++;
                } else {
                    blind++;
                }
                merged.push(t);
                continue;
            }
            if (t.removeAt !== undefined && t.removeAt <= today) {
                removed++; // 到期删除
                continue;
            }
            if (t.expireAt === undefined) {
                t.expireAt = today;
                t.removeAt = todayStr(40); // 过期 +40 天后移除（保留窗口供旧版本继续翻译）
                stamped++;
            } else {
                missingKept++;
            }
            merged.push(t);
        }
    }
    let appended = 0;
    for (const t of fresh.translations) {
        if (!known.has(t.original)) {
            merged.push(t);
            appended++;
        }
    }

    master.translations = merged;
    master.version = version;
    master.updatedAt = today;
    master.source = bundlePath;
    master.note = '母版目录：以最近一次 --clean 识别为基准精准合并（译文/skip 保留；识别不到且原文在源码中也不存在才标 expireAt，removeAt=expireAt+40 天到期删除；原文仍在源码属提取盲区不标过期；新候选追加末尾）。regex.original 为正则模式，sample 为该模式首次命中的原文。';
    const staticN = merged.filter((t) => !t.regex).length;
    master.counts = {
        total: merged.length,
        static: staticN,
        dynamic: merged.length - staticN,
        dynamicWithSample: merged.filter((t) => t.regex && t.sample != null).length,
    };
    // 保留母版原有行尾（LF/CRLF），避免整文件行尾翻转造成海量 diff
    const eol = raw.includes('\r\n') ? '\r\n' : '\n';
    fs.writeFileSync(masterPath, JSON.stringify(master, null, 2).replace(/\n/g, eol) + eol);
    return { kept, blind, cleared, stamped, missingKept, removed, appended, total: merged.length };
}

/** 渲染整个 built-in.js（注释是数据的投影） */
function renderCatalog({ existing, active, deprecated, version, bundleVersion }) {
    const total = active.length + deprecated.length;
    const L = [];
    L.push(`/*!`);
    L.push(` * Claude Code 内置汉化规则`);
    L.push(` * 本文件由 scripts/extract-ast.js 于 ${todayStr()} 自动生成，可整体重新生成；`);
    L.push(` * 但 chinese 字段的人工填写会被保留，请放心编辑翻译内容。`);
    L.push(` *`);
    L.push(` * 不变式：本文件每一条都必须有非空译文；待定项只存在于 scripts/out/pending.json。`);
    L.push(` * 提取来源: Claude Code ${bundleVersion} webview/index.js（AST 语义锚点提取）`);
    L.push(` * 目录版本: ${version}    规则总数: ${total}`);
    L.push(` *   生效: ${active.length}    保留期(未命中): ${deprecated.length}`);
    L.push(` *`);
    L.push(` * 生命周期说明：`);
    L.push(` *   - 规则在扫描中未命中时进入"保留期"（默认 30 天），注释中标注标记日期与到期日期；`);
    L.push(` *     到期自动移除（统计打印在控制台）。`);
    L.push(` *   - 保留期内旧版本 Claude Code 仍可命中这些规则，不会因升级汉化包而漏翻。`);
    L.push(` *   - 若原文在到期前重新出现，规则自动回到"生效"区。`);
    L.push(` */`);
    L.push(`module.exports = {`);
    L.push(`    version: ${JSON.stringify(version)},`);
    L.push(`    description: ${JSON.stringify(existing.description || '')},`);
    L.push(`    updatedAt: ${JSON.stringify(todayStr())},`);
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
    } else {
        // --file 指定时从路径解析版本号（anthropic.claude-code-X.Y.Z-...）
        const m = String(bundlePath).match(/anthropic\.claude-code-(\d+\.\d+\.\d+)-/i);
        if (m) version = m[1];
    }

    let src = fs.readFileSync(bundlePath, 'utf8');

    // 已汉化检测：只看文件名——存在 .bak 即视为已汉化，改用原版备份扫描
    const bak = bundlePath + '.bak';
    if (fs.existsSync(bak)) {
        console.log(`⚠ 检测到 .bak 备份（已汉化），改用原版扫描: ${bak}`);
        bundlePath = bak;
        src = fs.readFileSync(bak, 'utf8');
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
    ex.buildScopes(ast);
    ex.walk(ast, null, {});
    ex.neutralPass(ast);

    // ---------- 全量叶子对账 ----------
    // 独立遍历 AST，找出"像人话、但提取流程从未看见/收编"的字符串字面量。
    // 它们会被兜底成中性候选（进 pending 分诊），不允许静默消失。
    // 这一步不依赖任何手写样例，对所有结构和版本生效。
    const literalNodes = collectStringLiteralNodes(ast);
    const unaccountedProse = literalNodes.filter((n) =>
        isProseLike(n.value) &&
        !ex.captured.has(n) &&
        !ex.leafNodes.has(n) &&
        !ex.codeNodes.has(n) &&
        !ex.visited.has(n));
    for (const n of unaccountedProse) {
        ex.static.push({
            original: n.raw,
            value: n.value,
            chinese: '',
            context: 'neutral',
            span: [n.span.start, n.span.end],
        });
    }

    // 去重静态条目（同一原文多次出现）
    const seenStatic = new Map();
    for (const s of ex.static) {
        if (!seenStatic.has(s.original)) seenStatic.set(s.original, s);
    }
    const staticList = [...seenStatic.values()].sort((a, b) =>
        (a.context.startsWith('prop:') ? 0 : 1) - (b.context.startsWith('prop:') ? 0 : 1) || a.value.length - b.value.length
    );

    // 动态候选去重 + 延迟校验（字面量锚点窗口，避免 walk 阶段每条全文扫 2.8MB）
    const seenDyn = new Map();
    for (const d of ex.dynamic) {
        const key = d.regex;
        if (!seenDyn.has(key)) seenDyn.set(key, d);
    }
    const dynList = [...seenDyn.values()];
    {
        const tVal = Date.now();
        for (const d of dynList) {
            const r = countRegexHits(src, d.regex, { maxHits: 100, needSample: true });
            d.hits = r.hits;
            d.sample = r.sample;
            d.compileOk = r.compileOk;
        }
        dynList.sort((a, b) => b.hits - a.hits);
        console.log(`动态校验: ${dynList.length} 条（锚点窗口）${Date.now() - tVal}ms`);
    }

    // ---------- 干净识别模式（--clean）----------
    // 只输出候选清单：chinese 全空，不读 decisions、不合并 built-in.js、不写 JS。
    // 短词过滤与弱正则丢弃在此生效（与完整路由的 blacklist/weak-anchor 对齐）。
    if (args.merge && !args.clean) {
        console.error('✗ --merge 需要配合 --clean --json-out 使用');
        process.exit(1);
    }

    if (args.clean) {
        if (!args.jsonOut) {
            console.error('✗ --clean 需要配合 --json-out <path> 指定输出文件');
            process.exit(1);
        }

        const dropCounts = { 'blacklist-token': 0, shortcut: 0, marker: 0, 'pure-connective': 0 };
        const filteredStatic = staticList.filter((s) => {
            const reason = staticDropReason(s.value);
            if (reason) {
                dropCounts[reason] = (dropCounts[reason] || 0) + 1;
                return false;
            }
            return true;
        });
        // 无强静态锚点的动态规则（纯连接词锚点）→ 与 weak-anchor 对齐，不进清单
        // hits:0 → 匹配失败，无 sample 无法翻译，不进清单
        const filteredDyn = dynList.filter((d) => d.hits > 0 && hasStrongStaticAnchor(d.segments || []));
        const weakDropped = dynList.filter((d) => !hasStrongStaticAnchor(d.segments || [])).length;
        const zeroDropped = dynList.filter((d) => d.hits === 0 && hasStrongStaticAnchor(d.segments || [])).length;

        fs.mkdirSync(args.outDir, { recursive: true });
        const jsonPath = path.resolve(args.jsonOut);
        fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
        const freshJson = renderCleanCatalogJson({
            staticList: filteredStatic,
            dynList: filteredDyn,
            version,
            bundlePath,
        });
        let mergeStats = null;
        if (args.merge && fs.existsSync(jsonPath)) {
            mergeStats = mergeCleanIntoMaster(jsonPath, JSON.parse(freshJson), bundlePath, version, src);
        } else {
            fs.writeFileSync(jsonPath, freshJson);
            if (args.merge) console.log('（母版不存在，按全新识别写出）');
        }
        const droppedStatic = staticList.length - filteredStatic.length;
        console.log('\n========== 干净识别完成 ==========');
        console.log(`版本: ${version}`);
        console.log(`源:   ${bundlePath}`);
        console.log(`静态候选: ${filteredStatic.length} 条（过滤 ${droppedStatic}: ` +
            `token ${dropCounts['blacklist-token']} / 快捷键 ${dropCounts.shortcut} / 标记 ${dropCounts.marker} / 连接词 ${dropCounts['pure-connective']}）`);
        console.log(`正则候选: ${filteredDyn.length} 条（丢弃弱锚点 ${weakDropped} / 零命中 ${zeroDropped}；全部含 sample）`);
        if (mergeStats) {
            console.log(`输出: ${path.relative(process.cwd(), jsonPath)}（母版合并：识别保留 ${mergeStats.kept} / 盲区豁免 ${mergeStats.blind} / 清除过期 ${mergeStats.cleared} / 标过期 ${mergeStats.stamped} / 已标过期 ${mergeStats.missingKept} / 到期删除 ${mergeStats.removed} / 追加新增 ${mergeStats.appended} → 总计 ${mergeStats.total}）`);
        } else {
            console.log(`输出: ${path.relative(process.cwd(), jsonPath)}（chinese 全空）`);
        }
        return;
    }

    // ---------- 决策驱动分桶 ----------
    // 唯一决策来源：translations/decisions.json。
    // 有结构化 UI 锚点 → 默认可翻译（toTranslate，等待填译文）；
    // 无锚点 → 未决策（toDecide）；ignore / protocol / boundary → 不进入发布目录。
    const decisions = loadDecisions();
    // 有字符串叶子的复合规则：失败时不再让整句进入人工队列，直接提升叶子
    const groupedParents = new Set(ex.grouped.map((g) => g.groupedBy));
    const displayStatic = staticList.filter((s) => s.context !== 'neutral');
    const neutralStatic = staticList.filter((s) => s.context === 'neutral');
    const displayDynamic = dynList.filter((d) => d.context !== 'neutral');
    const neutralDynamic = dynList.filter((d) => d.context === 'neutral');

    const excerptOf = (span) => {
        const { start, end } = ex.toChar({ start: span[0], end: span[1] });
        return ex.src.slice(Math.max(0, start - 80), Math.min(ex.src.length, end + 80));
    };

    // 纯连接词静态段（" of " / " and"）不足以定位句子，语序无法推断。
    // 人工在 decisions.json 里显式 action=translate 可以覆盖。
    const dynamicWeak = (d) => !hasStrongStaticAnchor(d.segments || []);

    const staticRoute = (s) => {
        const dec = decisionForStatic(decisions, s);
        if (dec) {
            if (dec.action === 'ignore') return { verdict: 'ignore', reason: dec.reason || 'decision' };
            if (dec.logic === 'protocol' || dec.logic === 'boundary') {
                return { verdict: 'ignore', reason: `logic-${dec.logic}` };
            }
            return { verdict: 'translate', decision: dec };
        }
        // 短词过滤：命令/键名/快捷键/纯连接词碎片（决策可覆盖）
        const drop = staticDropReason(s.value ?? decodeLiteralRaw(s.original));
        if (drop) return { verdict: 'ignore', reason: drop };
        if (s.context === 'neutral' && !args.includeNeutral) return { verdict: 'decide' };
        return { verdict: 'translate' }; // 结构化 UI 锚点（或 --include-neutral）：默认可翻译
    };

    const dynamicRoute = (d) => {
        const dec = decisionForDynamic(decisions, d);
        if (dec) {
            if (dec.action === 'ignore') return { verdict: 'ignore', reason: dec.reason || 'decision' };
            if (dec.logic === 'protocol' || dec.logic === 'boundary') {
                return { verdict: 'ignore', reason: `logic-${dec.logic}` };
            }
            return { verdict: 'translate', decision: dec };
        }
        if (!d.compileOk || d.hits === 0) {
            // 有字符串叶子的复合规则：不整句丢弃，交给叶子提升
            if (groupedParents.has(d.regex)) return { verdict: 'ignore', reason: 'decomposed' };
            // 显示位置 + 有具体静态锚点：交给人工/手工规则，不静默丢弃
            if (d.context !== 'neutral' && hasStrongStaticAnchor(d.segments || [])) {
                return { verdict: 'translate', manual: d.compileOk ? 'dynamic-zero-hit' : 'dynamic-compile-failed' };
            }
            return { verdict: 'ignore', reason: d.compileOk ? 'no-hit' : 'compile-failed' };
        }
        if (dynamicWeak(d)) {
            if (groupedParents.has(d.regex)) return { verdict: 'ignore', reason: 'decomposed' };
            return { verdict: 'ignore', reason: 'weak-anchor' };
        }
        if (d.context === 'neutral' && !args.includeNeutral) return { verdict: 'decide' };
        return { verdict: 'translate' }; // 结构化 UI 锚点（或 --include-neutral）：默认可翻译
    };

    const pending = { toDecide: [], toTranslate: [], logicReview: [] };
    const dropped = [];
    // decisions.json 中已填写 chinese 的 translate 决策 → 直接生成发布规则
    const readyRules = [];
    const dynamicOutcomes = new Map(); // regex → route，供叶子提升判断

    const pendingStatic = (s, route) => {
        if (route.verdict === 'translate' && route.decision && route.decision.chinese) {
            readyRules.push({
                original: s.original,
                chinese: wrapChineseForLiteral(s.original, route.decision.chinese),
                context: s.context,
            });
            return;
        }
        const entry = {
            kind: 'static',
            original: s.original,
            value: s.value,
            context: s.context,
            span: s.span,
            excerpt: excerptOf(s.span),
        };
        if (route.decision) entry.decision = route.decision;
        if (route.manual) entry.manualReason = route.manual;
        if (route.verdict === 'translate') entry.needsChinese = true;
        (route.verdict === 'decide' ? pending.toDecide : pending.toTranslate).push(entry);
    };
    const pendingDynamic = (d, route) => {
        if (route.verdict === 'translate' && route.decision && route.decision.chinese) {
            readyRules.push({
                original: d.regex,
                chinese: route.decision.chinese,
                regex: true,
                flags: 'g',
                context: d.context,
                risk: d.risk,
                riskReason: d.riskReason,
                hits: d.hits,
            });
            return;
        }
        const entry = {
            kind: 'dynamic',
            original: d.regex,
            context: d.context,
            risk: d.risk,
            riskReason: d.riskReason,
            hits: d.hits,
            segments: d.segments,
            excerpt: d.excerpt,
        };
        if (route.decision) entry.decision = route.decision;
        if (route.manual) entry.manualReason = route.manual;
        if (route.verdict === 'translate') entry.needsChinese = true;
        (route.verdict === 'decide' ? pending.toDecide : pending.toTranslate).push(entry);
    };

    fs.mkdirSync(args.outDir, { recursive: true });
    const out = {
        source: bundlePath,
        version,
        generatedAt: new Date().toISOString(),
        generator: 'scripts/extract-ast.js (@swc/core)',
        note: '原始扫描结果：static.original 为原始字节形态可直接替换；dynamic.regex 已含捕获组与转义，hits 为全文件实测命中数。决策见 translations/decisions.json。',
        stats: {
            elementCalls: ex.elementCalls,
            constantRefs: ex.constantRefs,
            staticCount: staticList.length,
            displayStaticCount: displayStatic.length,
            neutralStaticCount: neutralStatic.length,
            dynamicCount: dynList.length,
            displayDynamicCount: displayDynamic.length,
            neutralDynamicCount: neutralDynamic.length,
            dynamicZeroHit: dynList.filter((d) => d.hits === 0).length,
            decisions: Object.keys(decisions).length,
        },
        static: staticList,
        dynamic: dynList,
    };
    const outPath = path.join(args.outDir, 'catalog-draft.json');
    if (args.debug) fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');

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
        if (args.debug) console.log(`\n调试输出: ${outPath}`);
        return;
    }

    const existing = loadExistingCatalog(args.catalog);
    const beforeActive = (existing.translations || []).filter((r) => r.chinese && !r.deprecatedSince).length;
    // 合并前已在保留期的规则集合：用于区分"本次新进入保留期"与"保留期延续"
    const prevDeprecated = new Set((existing.translations || []).filter((r) => r.deprecatedSince).map((r) => r.original));
    const merged = mergeCatalog(existing, staticList, dynList, src, args.retentionDays, version);

    // ---------- 决策应用：否决既有规则 ----------
    // decisions 中 ignore / protocol / boundary 的规则不进入发布目录。
    // 发布目录只保留 action=translate（或默认允许）+ 已有译文的规则。
    const decisionOfRule = (rule) => (rule.regex
        ? decisionForDynamic(decisions, rule)
        : decisionForStatic(decisions, { original: rule.original, value: decodeLiteralRaw(rule.original) }));

    // 历史中性分诊（已并入 decisions.json）的 ignore 是“候选级”结论，
    // 不能据此撤掉一条已有译文；只有显式 logic 策略或其它 ignore 才否决既有规则。
    const isCandidateLevelIgnore = (dec) => dec && dec.action === 'ignore' &&
        (dec.reason === 'neutral-review' || dec.source === 'neutral-review');
    const filterByDecision = (rules, bucket) => rules.filter((rule) => {
        const dec = decisionOfRule(rule);
        if (dec && !isCandidateLevelIgnore(dec) &&
            (dec.action === 'ignore' || dec.logic === 'protocol' || dec.logic === 'boundary')) {
            dropped.push({
                original: rule.original,
                reason: dec.reason || `logic-${dec.logic}`,
                bucket,
            });
            return false;
        }
        if (dec && dec.logic === 'internal') rule.logicUse = 'internal';
        return true;
    });
    merged.active = filterByDecision(merged.active, 'active');
    merged.deprecated = filterByDecision(merged.deprecated, 'deprecated');

    // ---------- 路由：历史空译文 + 新候选 ----------
    // 空译文条目绝不再写回 built-in.js；按决策/锚点分到 pending 或 dropped。
    const staticCandidateByOriginal = new Map(staticList.map((s) => [s.original, s]));
    const dynamicCandidateByRegex = new Map(dynList.map((d) => [d.regex, d]));

    let staleDrafts = 0;
    for (const rule of merged.untranslated) {
        const dec = decisionOfRule(rule);
        if (dec && (dec.action === 'ignore' || dec.logic === 'protocol' || dec.logic === 'boundary')) {
            dropped.push({ original: rule.original, reason: dec.reason || `logic-${dec.logic}`, bucket: 'untranslated' });
            continue;
        }
        if (rule.regex) {
            const d = dynamicCandidateByRegex.get(rule.original);
            if (!d) { staleDrafts++; continue; }
            const route = dynamicRoute(d);
            dynamicOutcomes.set(d.regex, route);
            if (route.verdict === 'ignore') {
                dropped.push({ original: rule.original, reason: route.reason, bucket: 'untranslated' });
                continue;
            }
            pendingDynamic(d, route);
        } else {
            const s = staticCandidateByOriginal.get(rule.original);
            if (!s) { staleDrafts++; continue; }
            const route = staticRoute(s);
            if (route.verdict === 'ignore') {
                dropped.push({ original: rule.original, reason: route.reason, bucket: 'untranslated' });
                continue;
            }
            pendingStatic(s, route);
        }
    }

    // 目录里尚未出现的新候选
    for (const s of staticList) {
        if (merged.knownOriginals.has(s.original)) continue;
        const route = staticRoute(s);
        if (route.verdict === 'ignore') {
            dropped.push({ original: s.original, reason: route.reason, bucket: 'new' });
            continue;
        }
        pendingStatic(s, route);
    }
    for (const d of dynList) {
        if (merged.knownOriginals.has(d.regex)) continue;
        const route = dynamicRoute(d);
        dynamicOutcomes.set(d.regex, route);
        if (route.verdict === 'ignore') {
            dropped.push({ original: d.regex, reason: route.reason, bucket: 'new' });
            continue;
        }
        pendingDynamic(d, route);
    }

    // ---------- 叶子提升 ----------
    // 复合规则失败/被忽略时，把收编的字符串叶子提升为独立候选。
    // 这是结构性兜底：叶子只要登记过，就不会因为父结构失败而消失。
    const translatedDynamics = new Set(
        [...merged.active, ...merged.deprecated].filter((r) => r.regex).map((r) => r.original)
    );
    const existingStaticOriginals = new Set(staticList.map((s) => s.original));
    const promotedOriginals = new Set();
    for (const g of ex.grouped) {
        if (existingStaticOriginals.has(g.original)) continue;
        const outcome = dynamicOutcomes.get(g.groupedBy);
        const parentHandled = translatedDynamics.has(g.groupedBy) ||
            (outcome && outcome.verdict === 'translate' && !outcome.manual) ||
            (outcome && outcome.verdict === 'decide');
        if (parentHandled) continue;
        if (promotedOriginals.has(g.original)) continue;
        promotedOriginals.add(g.original);
        const route = staticRoute(g);
        if (route.verdict === 'ignore') {
            dropped.push({ original: g.original, reason: route.reason, bucket: 'grouped' });
            continue;
        }
        pendingStatic(g, route);
    }

    // 决策里已填写 chinese 的条目 → 直接进入发布目录（空译文永远不会进目录）
    if (readyRules.length > 0) {
        const known = new Set([...merged.active, ...merged.deprecated].map((r) => r.original));
        for (const r of readyRules) {
            if (known.has(r.original)) continue;
            known.add(r.original);
            merged.active.push(r);
        }
    }

    // ---------- 审计：只出现在逻辑/协议位置的既有译文 ----------
    // 这里做的是“翻译了但不该翻”的清理：
    //   规则原文在 bundle 中出现，且所有出现位置都是比较/key/IPC/成员等代码位置，
    //   没有任何显示位置 → 翻译它只会改代码，不会改界面，自动降级为 ignore。
    // 只停在 UI+逻辑并存的情况不做自动决定，写入 pending.logicReview 供人工定 logic。
    const literalRoles = collectLiteralRoles(ast);
    const displaySpans = [];
    for (const s of ex.static) {
        const dec = decisionForStatic(decisions, s);
        if (s.context !== 'neutral' || (dec && dec.action === 'translate')) displaySpans.push(s.span);
    }
    displaySpans.sort((a, b) => a[0] - b[0]);

    const byteAtChar = (ci) => ex.byteStart[ci] + 1; // SWC span 是 1-based 字节
    const inDisplaySpan = (bytePos) => {
        let lo = 0, hi = displaySpans.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const [s, e] = displaySpans[mid];
            if (bytePos < s) hi = mid - 1;
            else if (bytePos >= e) lo = mid + 1;
            else return true;
        }
        return false;
    };
    const enclosingLiteral = (bytePos) => {
        let lo = 0, hi = literalRoles.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const l = literalRoles[mid];
            if (bytePos < l.start) hi = mid - 1;
            else if (bytePos >= l.end) lo = mid + 1;
            else return l;
        }
        return null;
    };

    // 只自动降级“明确是逻辑/协议值”的规则（比较、键名、IPC、成员属性）。
    // code/callee/array-item 等位置可能是运行时 UI 数据（如随机 spinner 动词数组
    // 在别处渲染），不能仅凭“提取器没把它标成显示位置”就判死。
    const CODE_ONLY_ROLES = new Set(['compare', 'key', 'ipc', 'member-prop']);

    /** 扫描某个原文在 bundle 中的所有出现位置 → { roles, anyDisplay } */
    const analyzeOccurrences = (original) => {
        const roles = new Set();
        let anyDisplay = false;
        let pos = src.indexOf(original);
        let count = 0;
        while (pos >= 0 && count < 50) {
            const b = byteAtChar(pos);
            const lit = enclosingLiteral(b);
            roles.add(lit ? lit.role : 'outside');
            if (inDisplaySpan(b)) anyDisplay = true;
            count++;
            pos = src.indexOf(original, pos + 1);
        }
        return { roles, anyDisplay, count };
    };

    // 键盘键名/枚举 token：即使首字母大写也属于协议值
    const KEYBOARD_TOKENS = new Set([
        'Tab', 'Enter', 'Escape', 'Backspace', 'Delete', 'Space', 'Home', 'End',
        'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
        'Shift', 'Ctrl', 'Meta', 'Alt', 'PageUp', 'PageDown',
    ]);

    const autoDemote = {};
    const logicReview = [];
    const seenLogic = new Set();
    const pushLogicReview = (original, value, chinese, analysis, extra) => {
        if (seenLogic.has(value)) return;
        seenLogic.add(value);
        logicReview.push({
            original,
            value,
            chinese,
            roles: [...analysis.roles],
            display: analysis.anyDisplay,
            // 建议值只是分诊提示：小写单词/无显示位置的多为枚举/协议值；
            // 首字母大写的文案更像 UI label。最终由 decisions.json 决定。
            suggestion: analysis.roles.has('ipc') ? 'boundary'
                : !analysis.anyDisplay ? 'protocol'
                : KEYBOARD_TOKENS.has(value) ? 'protocol'
                : /^[a-z]/.test(value) ? 'protocol' : 'internal',
            ...extra,
        });
    };

    for (const rule of merged.active) {
        if (rule.regex) continue;
        const key = decodeLiteralRaw(rule.original);
        const userDec = decisionOfRule(rule);
        if (userDec && userDec.logic) continue; // 人工已定 logic 策略：不再建议
        const analysis = analyzeOccurrences(rule.original);
        if (analysis.count === 0) continue;
        const codeOnly = !analysis.anyDisplay && analysis.roles.size > 0 &&
            [...analysis.roles].every((r) => CODE_ONLY_ROLES.has(r));
        if (codeOnly && !userDec) {
            autoDemote[key] = { action: 'ignore', reason: 'code-only', roles: [...analysis.roles] };
            dropped.push({ original: rule.original, reason: 'code-only', bucket: 'active', roles: [...analysis.roles] });
        } else if (analysis.roles.has('compare') || analysis.roles.has('ipc')) {
            pushLogicReview(rule.original, key, rule.chinese, analysis);
        }
    }

    // 待办里的静态候选同样要提示逻辑并存（例如按钮 label 同时被比较）
    for (const entry of [...pending.toDecide, ...pending.toTranslate]) {
        if (entry.kind !== 'static') continue;
        const dec = decisionForStatic(decisions, entry);
        if (dec && dec.logic) continue;
        const analysis = analyzeOccurrences(entry.original);
        if (analysis.roles.has('compare') || analysis.roles.has('ipc')) {
            pushLogicReview(entry.original, entry.value, '', analysis, { pending: true });
        }
    }
    const demotedKeys = new Set(Object.keys(autoDemote));
    if (demotedKeys.size > 0) {
        merged.active = merged.active.filter((r) => !demotedKeys.has(decodeLiteralRaw(r.original)));
        const added = saveAutoDecisions(autoDemote);
        console.log(`\n决策账本: 自动记录 ${added} 条 code-only 忽略决策`);
    }

    // ---------- 唯一待办队列 ----------
    pending.logicReview = logicReview;
    const pendingPath = path.join(args.outDir, 'pending.json');
    fs.writeFileSync(pendingPath, JSON.stringify({
        source: bundlePath,
        version,
        generatedAt: new Date().toISOString(),
        note: '唯一待办队列。toDecide=需要分诊（决定是否翻译）；toTranslate=已判定要翻，在 decisions.json 对应条目补 chinese 字段；logicReview=显示与逻辑并存，需要定 logic 策略。决策写 translations/decisions.json 后本清单不再出现。',
        counts: {
            toDecide: pending.toDecide.length,
            toTranslate: pending.toTranslate.length,
            logicReview: pending.logicReview.length,
            dropped: dropped.length,
        },
        toDecide: pending.toDecide,
        toTranslate: pending.toTranslate,
        logicReview: pending.logicReview,
    }, null, 2) + '\n');

    // ---------- 渲染发布目录 ----------
    const rendered = renderCatalog({
        existing,
        active: merged.active,
        deprecated: merged.deprecated,
        version: existing.version || '1.0.0',
        bundleVersion: version,
    });
    if (args.writeJs) {
        fs.writeFileSync(args.catalog, rendered);
    } else {
        console.log(`跳过写回 JS 目录（--no-write-js）: ${args.catalog}`);
    }
    if (args.jsonOut) {
        const jsonPath = path.resolve(args.jsonOut);
        fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
        fs.writeFileSync(jsonPath, renderCatalogJson({
            existing,
            active: merged.active,
            deprecated: merged.deprecated,
            version: existing.version || '1.0.0',
            bundleVersion: version,
        }));
        console.log(`JSON 目录: ${path.relative(process.cwd(), jsonPath)}`);
    }

    // ---------- 汇总诊断 ----------
    const zeroHit = dynList.filter((d) => d.hits === 0).length;
    const newlyDeprecated = merged.deprecated.filter((r) => !prevDeprecated.has(r.original)).length;

    console.log('\n========== 扫描与目录统计 ==========');
    console.log(`扫描: Claude Code ${version} · ${(src.length / 1024 / 1024).toFixed(1)}MB · SWC 解析 ${parseMs}ms`);
    console.log(`渲染树: 识别元素构造调用 ${ex.elementCalls} 处（标签名与图形属性已排除）`);
    console.log(`常量解析: 命中 ${ex.constantRefs} 处（显示位置引用的常量已升级为锚点候选）`);
    console.log(`全量叶子对账: 漏网人话字面量 ${unaccountedProse.length} 条（已兜底为中性候选）`);
    console.log(`扫描到: 静态候选 ${staticList.length} 条（显示锚点 ${displayStatic.length} / 中性 ${neutralStatic.length}）`);
    console.log(`        动态候选 ${dynList.length} 条（显示锚点 ${displayDynamic.length} / 中性 ${neutralDynamic.length}；有命中 ${dynList.length - zeroHit}，零命中 ${zeroHit}）`);
    console.log(`决策账本: ${Object.keys(decisions).length} 条 → ${path.relative(process.cwd(), DECISIONS_PATH)}`);
    console.log(`目录: ${path.relative(process.cwd(), args.catalog)}`);
    console.log(`  生效规则:      ${merged.active.length} 条（上次 ${beforeActive} 条）`);
    console.log(`  保留期:        ${merged.deprecated.length} 条（本次新进入 ${newlyDeprecated} 条）`);
    console.log(`  待分诊:        ${pending.toDecide.length} 条`);
    console.log(`  待填译文:      ${pending.toTranslate.length} 条`);
    console.log(`  逻辑复核:      ${pending.logicReview.length} 条（UI + 比较/IPC 并存）`);
    console.log(`  自动忽略:      ${demotedKeys.size} 条 code-only`);
    console.log(`  忽略/丢弃:     ${dropped.length} 条（含陈旧草稿 ${staleDrafts} 条）`);
    const replyRegex = dynList.filter((d) => d.hits > 0 && d.compileOk && !dynamicWeak(d));
    const riskLow = replyRegex.filter((r) => r.risk === 'low').length;
    const riskMid = replyRegex.filter((r) => r.risk === 'medium').length;
    const riskHigh = replyRegex.filter((r) => r.risk === 'high').length;
    console.log(`  动态正则风险:  🟢直译安全 ${riskLow} / 🟡需复核 ${riskMid} / 🔴必须人工 ${riskHigh}`);
    console.log(`  过期移除:      ${merged.expired.length} 条`);
    if (args.debug) console.log(`调试输出:      ${outPath}`);
    console.log(`\n输出:`);
    console.log(`  ${pendingPath}`);
    if (args.writeJs) console.log(`  ${args.catalog}`);
    if (args.jsonOut) console.log(`  ${path.resolve(args.jsonOut)}`);
}

if (require.main === module) {
    main();
}
module.exports = { Extractor, isTranslatableText, isProseLike, countRegexHits, longestLiteralRun };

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
 *      - 计算成员 _b[u] / arr[i]：静态键定位元素，动态键整本字典/整组数组软展开
 *      - 查表 helper 链 du(AN(x))：被追踪 helper 的调用型实参以显示上下文续走，
 *        追踪 ctx 带 copyGate（多词或像人话即文案，防小写短语被首字母大写门误杀）
 *      - 系统提示词、tool result 不是 UI 锚点，因此不会被常量解析升级
 *   2. 动态字符串自动生成正则规则（本项目此前完全依赖人工归纳）：
 *      - 模板字面量 `Run ${x} in terminal`  → `Run ([\w$…]+) in terminal`
 *      - '+' 拼接链  "msg "+n+" end"        → "msg "\+([\w$…]+)\+" end"
 *      - 数组混合元素 children:["a",x,"b"]  → "a",([^,\[\]]+),"b"
 *      捕获组按占位符表达式形态自动选择匹配器，并对每条候选做编译与实测命中校验。
 *   3. 输出：
 *      - 全部候选（含中性兜底，可能含系统提示词/tool result）→ 并入 built-in.json 母版，
 *        由人工翻译，或打 skip:1 + remark（运行时跳过）
 *      - 显示位短词（无空格单 token）不以裸词入库：向上下文拉取锚点
 *        （UI 属性对 / 元素标签 / UI 调用名），入库前校验锚点全部命中均落在
 *        显示位——校验不过则丢弃进分诊清单。杜绝裸词全局替换误伤同形的
 *        常量/比较/Set 代码位（如工具名 "Read"）。
 *
 * 已知实现细节：
 *   - SWC span 是 1-based 的 UTF-8 字节偏移，脚本内做了字节→字符映射
 *   - 逗号拼接的通用匹配器较保守，复杂表达式会让候选命中数为 0——这些进入"需人工"清单
 *
 * 用法：
 *   node scripts/extract-ast.js                # 默认：识别本机最新版 bundle 并合并 json 母版
 *   node scripts/extract-ast.js --ver 340      # 识别指定版本（支持 "340" 或 "2.1.340"，有无平台后缀均可）
 *   node scripts/extract-ast.js --file <path>  # 指定 bundle 路径
 *
 * 默认母版合并语义（等价 --clean --json-out translations/built-in.json --merge）：
 *   以既有母版为基准精准合并：译文/skip 原样保留；识别不到的先拿原文反查源码，
 *   源码里还在 = 提取盲区不标过期（识别恢复时自动清时间戳），源码里也没有才标
 *   expireAt（发现日）与 removeAt（expireAt+40 天，到期删除）；新候选追加末尾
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
        jsonOut: null, // 设置后额外写出 JSON 目录（默认 translations/built-in.json）
        clean: false, // 干净识别：只输出候选（chinese 全空），不合并既有译文
        merge: false, // 配合 --clean：以既有 json 母版为基准精准合并（不整文件重写）
        ver: null, // --ver 340 / --ver 2.1.340：按版本解析扩展目录
        debug: false,
        explain: null, // --explain <文本>：解释该字符串在提取管线里的判定轨迹
    };
    for (let i = 2; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--file') args.file = argv[++i];
        else if (a === '--ver') args.ver = argv[++i]; // "340" 或 "2.1.340"，自动解析扩展目录
        else if (a === '--ext-dir') args.extDirs.push(argv[++i]);
        else if (a === '--out-dir') args.outDir = argv[++i];
        else if (a === '--json-out') args.jsonOut = argv[++i];
        else if (a === '--clean') args.clean = true;
        else if (a === '--merge') args.merge = true;
        else if (a === '--debug') args.debug = true;
        else if (a === '--explain') args.explain = argv[++i];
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
            // 兼容有无平台后缀两种目录名：anthropic.claude-code-2.1.340 / ...-win32-x64
            const m = name.match(/-(\d+\.\d+\.\d+)(?:-|$)/);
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
    // 驼峰孪生：与 aria-label 同语义的组件 prop 写法（kr 组件收 ariaLabel）。
    // 不加则 tooltip 类单 token（Bookmarks/Close/Cancel/Back）落 soft 路径
    // 被 proseLike 的 identifier 形态检查误杀。ariaHidden/ariaHasPopup 等
    // ARIA 枚举值刻意不收（语义值非文案）。
    'ariaLabel',
    'closeLabel',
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
 * 命令分组注册调用：第 2 参数（index 1）是 section 分组标题。
 * 分组标题同时用于显示与分组键（数组列表 / 相等比较 / 注册参数），
 * 属于「同源副本」——必须与显示文案同步替换，否则 UI 与分组键失配。
 */
const SECTION_CALLS = new Set([
    'registerAction', 'registerActions', 'unregisterAction', 'unregisterActions',
]);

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
    let firstPos = null;   // 最早命中绝对位置（同站点去重用）
    let firstLen = 0;
    let re;
    try {
        re = new RegExp(pattern, 'g');
    } catch (e) {
        return { hits: 0, sample: null, compileOk: false, firstPos: null, firstLen: 0 };
    }

    const collect = (text, offset) => {
        re.lastIndex = 0;
        let m;
        while ((m = re.exec(text)) !== null) {
            hits++;
            const abs = (offset || 0) + m.index;
            if (firstPos === null || abs < firstPos) {
                firstPos = abs;
                firstLen = m[0].length;
            }
            if (sample === null && needSample && m[0]) {
                sample = m[0].length > 300 ? m[0].slice(0, 300) + '…' : m[0];
            }
            if (m.index === re.lastIndex) re.lastIndex++;
            if (hits >= maxHits) return;
        }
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
            return { hits: 0, sample: null, compileOk: true, firstPos: null, firstLen: 0 };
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
        return { hits, sample, compileOk, firstPos, firstLen };
    }

    // 无锚点：全文扫描（封顶 maxHits）
    collect(src, 0);
    return { hits, sample, compileOk, firstPos, firstLen };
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

/**
 * 短词：trim 后不含任何空白的单 token（"Read"、"Agent:"、"Read "）。
 * 这类词在源码里常同时出现在显示位与代码位（工具名常量/比较/Set），
 * 裸词全局替换会误伤代码位，显示位入库必须拉上下文锚定。
 */
function isShortWord(value) {
    if (typeof value !== 'string') return false;
    const t = value.trim();
    return t.length > 0 && !/\s/.test(t);
}

/** 整条原文是否就是一个引号字符串（裸词，含长句） */
const SINGLE_QUOTED = /^(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')$/;

/** 取原文尾部的引号字符串（锚点 = 前缀 + 尾词）；无则 null */
function trailingQuoted(original) {
    const m = /(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')$/.exec(original);
    return m ? m[0] : null;
}

/**
 * 译文继承：新条目（前缀变了但尾词相同）从同尾词的旧条目继承译文。
 * 旧条目按「前缀 verbatim + 尾词译文」结构可安全拆出尾词译文；
 * 结构对不上或旧条目是正则则返回 null 不硬套。
 * 典型场景：版本改版后锚点前缀（压缩变量）变了，译文不丢、只换前缀。
 */
function inheritChineseByTail(newOriginal, candidates) {
    const tail = trailingQuoted(newOriginal);
    if (!tail) return null;
    for (const old of candidates) {
        if (!old || old.regex || !old.chinese || old.original === newOriginal) continue;
        if (trailingQuoted(old.original) !== tail) continue;
        const oldPrefix = old.original.slice(0, old.original.length - tail.length);
        if (oldPrefix && !old.chinese.startsWith(oldPrefix)) continue;
        const tailZh = oldPrefix ? old.chinese.slice(oldPrefix.length) : old.chinese;
        const newPrefix = newOriginal.slice(0, newOriginal.length - tail.length);
        return newPrefix + tailZh;
    }
    return null;
}

function regexEscape(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 源码级短标识符白名单（不视为压缩产物；偏向多留=字面量，宁可保留字面脆弱也不过度通配）
const STABLE_IDENTS = new Set([
    'alt', 'div', 'role', 'span', 'code', 'pre', 'key', 'ref', 'id', 'for', 'tag',
    'arg', 'len', 'get', 'set', 'map', 'max', 'min', 'url', 'api', 'css', 'dom',
    'img', 'src', 'val', 'err', 'msg', 'tmp', 'res', 'req', 'num', 'str', 'obj',
    'arr', 'idx', 'log', 'row', 'col', 'min', 'max', 'pad', 'tab', 'box', 'btn',
    'utc', 'iso', 'now', 'day', 'week', 'size', 'type', 'name', 'data', 'prop',
    'item', 'list', 'node', 'text', 'from', 'with', 'this', 'self', 'next', 'prev',
]);
const JS_KEYWORDS = new Set([
    'return', 'typeof', 'void', 'true', 'false', 'this', 'new', 'delete', 'instanceof',
    'in', 'of', 'if', 'else', 'for', 'while', 'switch', 'case', 'default', 'break',
    'continue', 'function', 'var', 'let', 'const', 'class', 'extends', 'super', 'try',
    'catch', 'finally', 'throw', 'yield', 'await', 'async', 'static', 'do', 'with',
    'debugger', 'null', 'undefined', 'NaN', 'Infinity',
]);

/**
 * 是否为压缩产物标识符（→ 正则捕获组）：
 * 下划线/美元开头、单字符、或 ≤3 字符且不在白名单/关键字里。
 * 偏向保守：拿不准的按字面量处理（保持现状脆弱度，不引入过度通配）。
 */
function looksMinifiedIdent(name) {
    if (STABLE_IDENTS.has(name) || JS_KEYWORDS.has(name)) return false;
    if (/^[_$]/.test(name)) return true;
    if (name.length === 1) return true;
    if (name.length <= 3 && /^[A-Za-z][A-Za-z0-9]*$/.test(name)) return true;
    return false;
}

/**
 * 把锚点前缀编译为「压缩变量 → 捕获组」的正则片段，同时生成中文前缀
 * （压缩变量位置换成 $N 引用）。状态机：code / 字符串 / 模板（${} 递归回 code）。
 * 返回 { pattern, zhPrefix, groupCount }。
 */
function buildAnchorPattern(prefix) {
    let out = '';
    let zh = '';
    const groups = [];
    const segs = []; // 与动态候选一致的 segments（弱锚点过滤/语序分级复用）
    const staticPush = (txt) => {
        if (!txt) return;
        const last = segs[segs.length - 1];
        if (last && last.type === 'static') last.text += txt;
        else segs.push({ type: 'static', text: txt });
    };
    let i = 0;
    const n = prefix.length;
    let mode = 'code';   // 'code' | 'tpl'
    let inTplCode = false; // 当前 code 是否处于 ${} 内
    let brace = 0;
    let seg = 0;         // 当前字面段起点（待 esc 写出）
    const flush = (upTo) => {
        if (upTo > seg) {
            const txt = prefix.slice(seg, upTo);
            out += regexEscape(txt);
            zh += txt;
            staticPush(txt);
        }
    };
    while (i < n) {
        const ch = prefix[i];
        if (mode === 'code') {
            if (ch === '"' || ch === "'") {
                flush(i);
                let j = i + 1;
                while (j < n) {
                    if (prefix[j] === '\\') { j += 2; continue; }
                    if (prefix[j] === ch) break;
                    j++;
                }
                const lit = prefix.slice(i, Math.min(j + 1, n));
                out += regexEscape(lit);
                zh += lit;
                staticPush(lit);
                i = j + 1; seg = i;
                continue;
            }
            if (ch === '`') {
                flush(i);
                out += regexEscape('`');
                zh += '`';
                staticPush('`');
                mode = 'tpl'; i++; seg = i;
                continue;
            }
            if (/[A-Za-z_$]/.test(ch)) {
                const m = /^[A-Za-z_$][\w$]*/.exec(prefix.slice(i));
                const ident = m[0];
                if (looksMinifiedIdent(ident)) {
                    flush(i);
                    groups.push(ident);
                    out += '([A-Za-z_$][\\w$]*)';
                    zh += '$' + groups.length;
                    segs.push({ type: 'ph', expr: 'Identifier' });
                    i += ident.length; seg = i;
                    continue;
                }
                i += ident.length; // 稳定标识符留在字面段里
                continue;
            }
            if (inTplCode && ch === '{') { brace++; i++; continue; }
            if (inTplCode && ch === '}') {
                if (brace === 0) {
                    flush(i);
                    out += regexEscape('}');
                    zh += '}';
                    staticPush('}');
                    i++; seg = i;
                    mode = 'tpl'; inTplCode = false;
                    continue;
                }
                brace--; i++; continue;
            }
            i++; // 其余代码字符（运算符/数字/括号）留在字面段
            continue;
        }
        // mode === 'tpl'（模板静态段）
        if (ch === '\\') { i += 2; continue; }
        if (ch === '`') {
            flush(i);
            out += regexEscape('`');
            zh += '`';
            staticPush('`');
            i++; seg = i;
            mode = 'code'; inTplCode = false;
            continue;
        }
        if (ch === '$' && prefix[i + 1] === '{') {
            flush(i);
            out += regexEscape('${');
            zh += '${';
            staticPush('${');
            i += 2; seg = i;
            mode = 'code'; inTplCode = true; brace = 0;
            continue;
        }
        i++;
    }
    flush(n);
    return { pattern: out, zhPrefix: zh, groupCount: groups.length, segments: segs };
}

/**
 * 锚点 → 捕获组正则（前缀含压缩变量时）。
 * 校验：编译通过、命中 >0、每个命中的尾词位置都是显示位。
 * chinese 需以原前缀开头才能重建（前缀 verbatim + 尾词译文）；对不上则置空重翻。
 * ctx: { src, byteStart, displaySpans, litByStart }
 */
function convertAnchorToRegex(original, chinese, ctx) {
    const tail = trailingQuoted(original);
    if (!tail || original.length <= tail.length) return null;
    const prefix = original.slice(0, original.length - tail.length);
    const built = buildAnchorPattern(prefix);
    if (built.groupCount === 0) return null; // 前缀无压缩变量，字面锚已是最稳形态
    const pattern = built.pattern + regexEscape(tail);
    let re;
    try { re = new RegExp(pattern, 'g'); } catch { return null; }
    let hits = 0, sample = null, ok = true;
    let m;
    while ((m = re.exec(ctx.src)) !== null) {
        hits++;
        if (hits === 1) sample = m[0].length > 300 ? m[0].slice(0, 300) : m[0];
        const tailStart = m.index + m[0].length - tail.length;
        if (tailStart < 0) { ok = false; break; }
        const b = ctx.byteStart[tailStart] + 1; // SWC 1-based 字节
        const node = ctx.litByStart && ctx.litByStart.get(b);
        if (!node || node.raw !== tail || !ctx.displaySpans.has(b)) { ok = false; break; }
        if (hits > 100) { ok = false; break; } // 命中过多 = 通配过宽
        if (m[0].length === 0) re.lastIndex++;
    }
    if (!ok || hits === 0) return null;
    let zh = '';
    if (chinese) {
        zh = chinese.startsWith(prefix) ? built.zhPrefix + chinese.slice(prefix.length) : '';
    }
    return { pattern, chinese: zh, hits, sample, segments: built.segments };
}

/** 规则原文（含引号/转义）→ 纯文本，用于查找与人工阅读 */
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

/** 收集 AST 中所有字符串字面量节点（全量对账用，独立于提取流程） */
function collectStringLiteralNodes(ast) {
    const out = [];
    (function walk(node) {
        if (!node || typeof node !== 'object') return;
        if (!node.type) {
            // 包装对象（ClassMethod.function 等）必须下钻全部子键，
            // 否则全量叶子对账对类方法体失明
            for (const k of Object.keys(node)) {
                if (k === 'span' || k === 'loc') continue;
                const v = node[k];
                if (Array.isArray(v)) v.forEach(walk);
                else if (v && typeof v === 'object') walk(v);
            }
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
    constructor(source, opts = {}) {
        this.src = source;
        this.log = opts.log || console.log; // 可注入日志器：quiet 模式/测试用空函数静音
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
        // 短词锚定：祖先栈（walk 维护）、显示位字节集合、分诊丢弃清单
        this.ancestorStack = [];
        this.displaySpans = new Set(); // prop: 上下文 StringLiteral 的 span.start（1-based 字节）
        this.shortDrops = []; // { value, context, span } 无安全形态被丢弃的显示位短词
        this._litByStart = null; // span.start → StringLiteral（校验期一次性构建）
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
                // 包装对象（ClassMethod.function 等）必须下钻全部子键，
                // 否则类方法里的 return 元素调用永远发现不了
                for (const k of Object.keys(n)) {
                    if (k === 'span' || k === 'loc') continue;
                    const v = n[k];
                    if (Array.isArray(v)) for (const x of v) visit(x, currentFn);
                    else if (v && typeof v === 'object') visit(v, currentFn);
                }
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
        // SWC 的计算成员没有 computed:true 标志——属性包在 Computed 节点里
        const isComputed = !!(expr.computed || (expr.property && expr.property.type === 'Computed'));
        if (expr.type === 'MemberExpression' && !isComputed) {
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
        // 计算成员：_b[u] / arr[i] —— 第三类（字典/数组标签）的显示引用形态。
        // 能静态定位（数字下标 / 字符串键常量）→ 精确到元素，调用方按原上下文走；
        // 动态键 → 整本字典/整组数组返回，调用方以软显示展开
        // （isProseLike + isSoftText 双门挡住混在其中的代码值）。
        if (expr.type === 'MemberExpression' && isComputed) {
            const obj = this.resolveValueNode(expr.object, depth + 1);
            if (!obj) return null;
            const propNode = expr.property.type === 'Computed' ? expr.property.expression : expr.property;
            const keyNode = this.resolveValueNode(propNode, depth + 1);
            if (obj.type === 'ArrayExpression') {
                if (keyNode && keyNode.type === 'NumericLiteral') {
                    const el = (obj.elements || [])[keyNode.value];
                    if (el) return this.resolveValueNode(el.expression ?? el, depth + 1);
                    return null;
                }
                return obj;
            }
            if (obj.type === 'ObjectExpression') {
                if (keyNode && keyNode.type === 'StringLiteral') {
                    for (const p of obj.properties || []) {
                        if (p.type !== 'KeyValueProperty') continue;
                        const k = p.key && (p.key.value ?? p.key.name);
                        if (k === keyNode.value) return this.resolveValueNode(p.value, depth + 1);
                    }
                    return null; // 键确定但字典无此项
                }
                return obj;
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
            // copyGate：已解析容器的值多为小写开头短语（"this project (just you)"），
            // proseLike 的首字母大写门会误杀——改用「多词或像人话」判定（见 textContext）
            return { display: true, prop: ctx.prop, uiContainer: true, soft: true, copyGate: true };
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
        // SWC 的包装对象没有 type：ExprOrSpread（new Map([[...]]) 的实参）、
        // ClassMethod.function（类方法的 body/params）等——必须下钻全部子键。
        // 只认 expression 会让整个类方法体成为提取盲区（三元标签、状态字典、
        // 通知文案等全部静默消失）。
        if (!node.type) {
            for (const k of Object.keys(node)) {
                if (k === 'span' || k === 'loc') continue;
                const v = node[k];
                if (Array.isArray(v)) {
                    for (const item of v) this.walk(item, parent, ctx);
                } else if (v && typeof v === 'object') {
                    this.walk(v, parent, ctx);
                }
            }
            return;
        }
        if (node.type === 'StringLiteral') this.visited.add(node);
        if (ctx && ctx.code) {
            // 代码上下文整棵子树跳过，不再深入寻找 UI 属性
            this.markSubtreeCode(node);
            return;
        }

        // 短词锚定需要父链定位上下文：祖先栈由这里维护，finally 保证配对
        this.ancestorStack.push(node);
        try {
            this._walkNode(node, parent, ctx);
        } finally {
            this.ancestorStack.pop();
        }
    }

    /** 实际遍历体（祖先栈由 walk 维护，供短词锚定拉取上下文） */
    _walkNode(node, parent, ctx) {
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
                    childCtx = { display: true, prop: keyName, soft: true, uiContainer: true, copyGate: !!ctx.copyGate };
                } else if (ctx.uiContainer) {
                    // UI 容器里的非标准 key（组件自定义 props / 配置对象字段）：
                    // 保守地按“像人话”判定，避免把 variant:"primary" 这类枚举当成文案
                    childCtx = { display: true, prop: keyName, uiContainer: true, soft: true, copyGate: !!ctx.copyGate };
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
                // copyGate：helper 常是查表包装（AN(e){return qfn[e]??e}），返回的
                // 小写短语（"project local settings"）会被 proseLike 首字母大写门误杀——
                // copyGate 改判「多词或像人话」，代码型单 token 仍被挡。
                if (ctx.display) {
                    const traceFn = this.resolveCalleeFunction(node.callee);
                    this.traceFunctionReturns(traceFn, { ...ctx, soft: true, copyGate: true });
                    // 被追踪 helper 的“调用型”实参是显示管线的一环（du(AN(x)) 里内层的
                    // AN(x) 是查表 helper，不继续走就断链）：以显示+copyGate 继续；
                    // 字面量实参保持既有语义（作为代码值处理，防 helper 收 code 参数被误翻）
                    if (traceFn) {
                        for (const a of node.arguments || []) {
                            const ex = a.expression ?? a;
                            if (ex && ex.type === 'CallExpression') {
                                this.walk(ex, node, { ...ctx, copyGate: true });
                            }
                        }
                    }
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
        if (context.startsWith('prop:')) {
            this.displaySpans.add(node.span.start);
        } else if (isShortWord(node.value)) {
            // 中性位短词不裸入库（设计约定）：显示位升级后走锚定路径；
            // 永远升不到显示位 = 不是界面文案（多为模式串/检测串）
            return;
        }

        if (this.captured.has(node)) {
            // 已收录：若本次是显示上下文、原为 neutral，就地升级。
            // 典型：kr=(()=>{return"Queue…"}) 先被中性扫到，之后 children:kr 才解析到 UI 位置。
            if (context.startsWith('prop:')) {
                const start = node.span.start;
                for (const s of this.static) {
                    if (s.span && s.span[0] === start && s.context === 'neutral') {
                        s.context = context;
                        // 中性首见 → 显示位升级的短词：补登记裁决元数据（裸词/逃逸/结构候选），
                        // 最终形态由 validateShortAnchors 统一裁决
                        if (isShortWord(node.value) && s.shortRaw === undefined) {
                            s.shortRaw = node.raw;
                            s.shortEscape = this.hasValueEscape();
                            s.shortCandidates = this.buildShortAnchorCandidates(node);
                        }
                        break;
                    }
                }
            }
            return;
        }
        // 只有真正入选项才标记 captured；否则后续常量解析仍可把它升级为 display
        this.captured.add(node);
        let original = node.raw; // 原始字节（含引号和转义），与现有 translator 的替换形态一致
        let shortMeta = null;
        if (context.startsWith('prop:') && isShortWord(node.value)) {
            // 显示位短词：登记裸词 + 逃逸判定 + 结构候选，最终形态由
            // validateShortAnchors 在全量分类后裁决：
            //   裸词（值不逃逸且全部出现都在显示位）→ 结构锚定 → 分诊
            shortMeta = {
                shortRaw: node.raw,
                shortEscape: this.hasValueEscape(),
                shortCandidates: this.buildShortAnchorCandidates(node),
            };
        }
        this.static.push({
            original,
            value: node.value,
            chinese: '',
            context,
            span: [node.span.start, node.span.end],
            ...(shortMeta || {}),
        });
    }

    /**
     * 字面量的值是否"逃逸"：祖先链上存在变量初始化器 / 赋值 / return——
     * 值经名字流向代码，出现位全显示也不能证明裸替换安全
     * （如 _X="Bearer|Basic" 出现位唯一且被判显示，但 _X 还喂给检测逻辑）。
     * 例外：路径先穿过"显示汇"（元素构造调用 / UI 调用的实参）则值已被消费，不算逃逸。
     */
    hasValueEscape() {
        const stack = this.ancestorStack;
        for (let i = stack.length - 2; i >= 0; i--) {
            const a = stack[i];
            if (a.type === 'VariableDeclarator' || a.type === 'AssignmentExpression' || a.type === 'ReturnStatement') {
                return true;
            }
            if (a.type === 'CallExpression') {
                // 该调用是否经实参消费了我们的路径，且是显示汇（元素构造 / 组件构造 / UI 调用）
                const args = a.arguments || [];
                const child = stack[i + 1];
                const argIdx = child ? args.findIndex((w) => w && (w.expression ?? w) === child) : -1;
                if (argIdx >= 0) {
                    const tag = args[0] && (args[0].expression ?? args[0]);
                    const isElement = tag && tag.type === 'StringLiteral';
                    const isUiCall = UI_CALLS.has(this.calleeName(a.callee));
                    // 组件构造 d(kr,{...})：与元素构造同理——值被组件消费渲染，
                    // 逃逸的是元素实例而非字符串本身（形状判定与 handleComponentCall 对齐）。
                    // 注意 SWC 的 arguments 是无类型包装 {expression:...}，必须解包再解析
                    const isComponent = (function () {
                        if (!tag || (tag.type !== 'Identifier' && tag.type !== 'MemberExpression')) return false;
                        const cal = a.callee;
                        if (!cal || (cal.type !== 'Identifier' && this.calleeName(cal) !== 'createElement')) return false;
                        const secondArg = args[1] && (args[1].expression ?? args[1]);
                        const second = secondArg && this.resolveValueNode(secondArg);
                        return args.length >= 2 && second && (
                            second.type === 'ObjectExpression' ||
                            second.type === 'NullLiteral' ||
                            this.isObjectAssignCall(second)
                        );
                    }).call(this);
                    if (isElement || isUiCall || isComponent) return false; // 值被显示汇消费，未逃逸
                }
            }
        }
        return false;
    }

    // ---- 显示位短词的上下文锚定 ----

    /**
     * 为显示位短词生成候选锚点（源码连续片段，均以该字符串原文结尾）：
     *   A0. 中间粒度：字面量向上的表达式/语句级起点（三元、赋值、return、
     *       表达式语句、函数体、内层调用……）——短词深嵌套在巨型表达式里时，
     *       若直接跳到最近 KV（A），锚点=整个属性值（数千字符 → 整链巨型规则）。
     *       A0 提供几百字符级的候选，配合"最短优先"择优把锚点收窄到够用即可。
     *   A. 最近的 UI 属性对：children:"Read"
     *   B. A 向前扩一个同级属性：toolNameText,children:"Read"（提高独特性）
     *   C. 元素构造调用的位置参数（children 传参形态）："span",{...},"Read"
     *   D. UI 调用名起切：showNotification("Done")
     * 只做结构切片不做安全判断——校验在 validateShortAnchors（需要全量显示位分类）。
     */
    buildShortAnchorCandidates(node, stack = this.ancestorStack) {
        const raw = node.raw;
        const endChar = this.toChar(node.span).end;
        const out = [];
        // SWC 的 KeyValueProperty 没有自己的 span，起点取 key（其次 value）
        const startByteOf = (n) => {
            if (!n) return null;
            if (n.span) return n.span.start;
            if (n.key && n.key.span) return n.key.span.start;
            if (n.value && n.value.span) return n.value.span.start;
            return null;
        };
        const push = (startByte) => {
            if (startByte == null) return;
            const startChar = byteToChar(this.byteStart, Math.max(0, startByte - 1));
            if (startChar >= endChar) return;
            const s = this.src.slice(startChar, endChar);
            if (s.endsWith(raw) && !out.includes(s)) out.push(s);
        };

        // A0：中间粒度锚——由内向外收集表达式/语句级起点，遇最近 KV 即止
        // （KV 及更外层由 A/B/C/D 覆盖，无需重复）
        const MID_ANCHOR_TYPES = new Set([
            'ConditionalExpression', 'AssignmentExpression', 'LogicalExpression',
            'ReturnStatement', 'ExpressionStatement',
            'ArrowFunctionExpression', 'FunctionExpression',
            'VariableDeclarator', 'CallExpression',
        ]);
        for (let i = stack.length - 1; i >= 0; i--) {
            const n = stack[i];
            if (n.type === 'KeyValueProperty') break;
            if (MID_ANCHOR_TYPES.has(n.type)) push(startByteOf(n));
        }

        // A/B：最近的 KeyValueProperty（它必然是显示属性对——非 UI key 的值不会带 prop: 上下文）
        let kv = null, kvIdx = -1;
        for (let i = stack.length - 1; i >= 0; i--) {
            if (stack[i].type === 'KeyValueProperty') { kv = stack[i]; kvIdx = i; break; }
        }
        if (kv) {
            push(startByteOf(kv.key) ?? startByteOf(kv));
            const obj = kvIdx > 0 ? stack[kvIdx - 1] : null;
            if (obj && obj.type === 'ObjectExpression') {
                const props = obj.properties || [];
                const i0 = props.indexOf(kv);
                for (let j = i0 - 1; j >= 0; j--) {
                    if (props[j]) {
                        const sb = startByteOf(props[j]);
                        if (sb != null) { push(sb); break; }
                    }
                }
            }
        }

        // C：元素构造调用（首参为字符串标签）的第 3+ 实参（children 位置传参）
        for (let i = stack.length - 1; i >= 0; i--) {
            const a = stack[i];
            if (a.type !== 'CallExpression') continue;
            const args = a.arguments || [];
            const tag = args[0] && (args[0].expression ?? args[0]);
            if (!(tag && tag.type === 'StringLiteral')) continue;
            const child = stack[i + 1];
            const argIdx = args.findIndex((w) => w && (w.expression ?? w) === child);
            if (argIdx >= 2) push(tag.span.start);
        }

        // D：UI 调用（showNotification 等）——用源码级的调用名切，不带 minified 接收者
        for (let i = stack.length - 1; i >= 0; i--) {
            const a = stack[i];
            if (a.type !== 'CallExpression') continue;
            const name = this.calleeName(a.callee);
            if (!UI_CALLS.has(name)) continue;
            const cal = a.callee;
            const start = cal.type === 'Identifier' ? cal.span.start
                : (cal.type === 'MemberExpression' && cal.property ? cal.property.span.start : null);
            push(start);
            break;
        }

        return out;
    }

    /** 构建 span.start → StringLiteral 映射（一次性，校验用） */
    buildLitIndex(ast) {
        if (this._litByStart) return this._litByStart;
        const map = new Map();
        const ranges = [];
        for (const n of collectStringLiteralNodes(ast)) {
            map.set(n.span.start, n);
            ranges.push(n);
        }
        // 模板静态段也纳入区间（选择器可能写在模板里）
        (function collectTpl(node) {
            if (!node || typeof node !== 'object') return;
            if (Array.isArray(node)) { node.forEach(collectTpl); return; }
            if (!node.type) { for (const k of Object.keys(node)) { if (k === 'span' || k === 'loc') continue; const v = node[k]; if (v && typeof v === 'object') collectTpl(v); } return; }
            if (node.type === 'TemplateElement' && node.span) ranges.push(node);
            for (const k of Object.keys(node)) { if (k === 'span' || k === 'loc') continue; const v = node[k]; if (v && typeof v === 'object') collectTpl(v); }
        })(ast);
        ranges.sort((a, b) => a.span.start - b.span.start);
        this._litRanges = ranges;
        this._litByStart = map;
        return map;
    }

    /** 覆盖指定 1-based 字节位置的最大字符串/模板段节点（无则 null） */
    findContainingLiteral(bytePos) {
        const ranges = this._litRanges;
        if (!ranges || ranges.length === 0) return null;
        let lo = 0, hi = ranges.length - 1, hit = null;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const n = ranges[mid];
            if (n.span.start > bytePos) hi = mid - 1;
            else if (n.span.end <= bytePos) lo = mid + 1;
            else { hit = n; break; }
        }
        return hit;
    }

    /**
     * 该字面量是否为「可翻译属性」的属性选择器且值等于 word：
     *   button[aria-label="Bookmarks"]
     * 选择器引用的是本地渲染的显示值，必须与属性同翻（双侧一致）——不算钉死位。
     * class/id 等结构属性选择器、任意其他大字符串一律不算（仍走否决）。
     */
    isTranslatableAttrSelector(node, word) {
        if (!node || typeof word !== 'string' || !word) return false;
        let v;
        if (node.type === 'TemplateElement') v = node.value && node.value.cooked;
        else v = node.value;
        if (typeof v !== 'string') return false;
        const esc = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        for (const attr of UI_PROPS) {
            const a = attr.replace(/-/g, '\\-');
            try {
                if (new RegExp('\\[' + a + '=\\s*([\'"])' + esc + '\\1\\s*\\]').test(v)) return true;
            } catch { /* 属性名不含元字符，理论不会失败 */ }
        }
        return false;
    }

    /**
     * 校验锚点安全：锚点在源码中的每一处命中，其字符串部分必须对应
     * 一个已分类为显示位（prop: 上下文）的同原文 StringLiteral。
     * 任何一处落在代码位/未分类位置 → 锚点作废（宁缺勿坏）。
     */
    validateAnchor(anchor, raw) {
        const litByStart = this._litByStart;
        if (!litByStart) return false;
        let from = 0, hits = 0;
        for (;;) {
            const idx = this.src.indexOf(anchor, from);
            if (idx === -1) break;
            from = idx + anchor.length;
            hits++;
            const strChar = idx + anchor.length - raw.length;
            if (strChar < 0) return false;
            const strSpanStart = this.byteStart[strChar] + 1; // SWC 1-based 字节
            const n = litByStart.get(strSpanStart);
            if (!n || n.raw !== raw) {
                // 裸词作为子串出现在更大的字符串里——若那是「可翻译属性」的
                // 属性选择器（button[aria-label="Bookmarks"]），选择器查的就是
                // 本地渲染的显示值，必须与属性同翻（双侧一致）→ 不否决。
                // class/id 结构选择器与任意其他大字符串仍走否决。
                const containing = this.findContainingLiteral(strSpanStart);
                if (containing && this.isTranslatableAttrSelector(containing, decodeLiteralRaw(raw))) continue;
                return false;
            }
            if (!this.displaySpans.has(strSpanStart)) return false;
        }
        return hits > 0;
    }

    /** 按候选顺序选出第一个通过校验的锚点；全部失败返回 null */
    pickValidAnchor(candidates, raw) {
        for (const c of candidates) {
            if (this.validateAnchor(c, raw)) return c;
        }
        return null;
    }

    /**
     * 构建「同源分组标题」索引（一次遍历 AST，供所有短词复用）：
     *  - byValue：所有 StringLiteral 按 value 分组，附祖先链；
     *  - sectionTitles：SECTION_CALLS 第 2 参数槽里的字符串值（命令分组标题集合）；
     *  - sectionKeyVars：与 >=2 个不同 sectionTitles 做过 ===/!== 的标识符（分组键变量）。
     */
    buildSameSourceIndex(ast) {
        const byValue = new Map();
        const sectionTitles = new Set();
        for (const { node, ancestors } of collectStringLiteralNodesWithParent(ast)) {
            const v = node.value;
            if (!byValue.has(v)) byValue.set(v, []);
            byValue.get(v).push({ node, ancestors });
            for (let i = ancestors.length - 1; i >= 0; i--) {
                const a = ancestors[i];
                if (!a || a.type !== 'CallExpression') continue;
                const args = a.arguments || [];
                const child = ancestors[i + 1];
                const argIdx = args.findIndex((w) => w === child || (w && w.expression === child));
                const callee = a.callee;
                const name = callee && (callee.value || callee.name ||
                    (callee.property && (callee.property.value || callee.property.name)));
                if (argIdx === 1 && SECTION_CALLS.has(name)) sectionTitles.add(v);
                break; // 只看最近的 CallExpression
            }
        }
        const cmpCount = new Map();
        for (const [val, list] of byValue) {
            if (!sectionTitles.has(val)) continue;
            for (const { node: lit, ancestors } of list) {
                const par = ancestors[ancestors.length - 1];
                if (!par || par.type !== 'BinaryExpression' ||
                    (par.operator !== '===' && par.operator !== '!==')) continue;
                const other = par.left === lit ? par.right : (par.right === lit ? par.left : null);
                if (!other || other.type !== 'Identifier') continue;
                const name = other.value || other.name;
                if (!cmpCount.has(name)) cmpCount.set(name, new Set());
                cmpCount.get(name).add(val);
            }
        }
        const sectionKeyVars = new Set();
        for (const [name, vals] of cmpCount) if (vals.size >= 2) sectionKeyVars.add(name);
        return { byValue, sectionTitles, sectionKeyVars };
    }

    /**
     * 同源分组标题的裸词准入判定（两条信号）：
     * 一个 display 短词 w 若在源码里的【全部】出现点都能归入「UI 分组标题槽」，
     * 则允许裸词全量替换（同源副本必须同步翻，否则 UI 与分组键失配）。
     * 出现点允许的条件（display 位天然允许，其余靠两条信号）：
     *   信号1 同位并列：
     *     - 分组标题数组的元素（数组内 StringLiteral 全是 sectionTitles 成员或标题形态词）；
     *     - SECTION_CALLS 的第 2 参数槽（section 名）；
     *     - 显示三元分支（另一分支是标题形态 UI 文案，如 "Select a model" / "Other model"）。
     *   信号2 相等配对：
     *     - === / !== 的一侧，另一侧是 section-key 变量（该变量与多个 sectionTitles 做过相等比较）。
     * 任一出现点无法证明同源（如工具名 "Read" 落在代码常量/协议位）→ 否决，
     * 保持原有锚定裁决，杜绝异源同形误伤。
     */
    sameSourceBare(w, node, index) {
        if (node.shortEscape) return false;
        const occs = index.byValue.get(w);
        if (!occs || occs.length === 0) return false;
        const titles = index.sectionTitles;
        if (!titles.has(w)) return false; // 不是分组标题，不走同源放宽

        // 标题形态：首字母大写的英文词/短语，或已是分组标题（排除小写 id/协议串）
        const isTitleLike = (v) => typeof v === 'string' &&
            (titles.has(v) || (/^[A-Z]/.test(v.trim()) && /^[A-Za-z0-9 &()\-]+$/.test(v.trim())));

        for (const { node: lit, ancestors } of occs) {
            if (this.displaySpans.has(lit.span.start)) continue; // display 位天然放行

            // 信号 1（同位并列）
            let ok = false;
            // a) 分组标题数组元素
            for (let i = ancestors.length - 1; i >= 0; i--) {
                const a = ancestors[i];
                if (!a || a.type !== 'ArrayExpression') continue;
                const elems = (a.elements || []).map((e) => e && (e.expression || e)).filter(Boolean);
                if (elems.length >= 2 && elems.every((e) =>
                    e.type === 'StringLiteral' && isTitleLike(e.value))) ok = true;
                break;
            }
            // b) SECTION_CALLS 第 2 参数槽
            if (!ok) {
                for (let i = ancestors.length - 1; i >= 0; i--) {
                    const a = ancestors[i];
                    if (!a || a.type !== 'CallExpression') continue;
                    const args = a.arguments || [];
                    const child = ancestors[i + 1];
                    const argIdx = args.findIndex((x) => x === child || (x && x.expression === child));
                    const callee = a.callee;
                    const name = callee && (callee.value || callee.name ||
                        (callee.property && (callee.property.value || callee.property.name)));
                    if (argIdx === 1 && SECTION_CALLS.has(name)) ok = true;
                    break;
                }
            }
            // c) 显示三元分支（另一分支是标题形态 UI 文案）
            if (!ok) {
                for (let i = ancestors.length - 1; i >= 0; i--) {
                    const a = ancestors[i];
                    if (!a || a.type !== 'ConditionalExpression') continue;
                    const other = a.consequent === lit ? a.alternate :
                        (a.alternate === lit ? a.consequent : null);
                    if (other && other.type === 'StringLiteral' && isTitleLike(other.value)) ok = true;
                    break;
                }
            }
            if (ok) continue;

            // 信号 2（相等配对）：与 section-key 变量比较
            const par = ancestors[ancestors.length - 1];
            if (par && par.type === 'BinaryExpression' &&
                (par.operator === '===' || par.operator === '!==')) {
                const other = par.left === lit ? par.right : (par.right === lit ? par.left : null);
                if (other && other.type === 'Identifier' &&
                    index.sectionKeyVars.has(other.value || other.name)) ok = true;
            }
            if (!ok) return false; // 出现异源出现点 → 否决裸词
        }
        return occs.length > 0;
    }

    /**
     * 全量分类完成后统一校验静态条目里的短词锚点：
     * 通过 → original 换成锚点串；全部候选失败 → 从候选清单移除并进分诊。
     * 必须在 walk/neutralPass 之后、去重之前调用（同词不同上下文靠锚点区分）。
     */
    validateShortAnchors(ast) {
        this.buildLitIndex(ast);
        const sameSource = this.buildSameSourceIndex(ast);
        let bare = 0, anchored = 0, retried = 0;
        const list = this.static;
        for (let i = list.length - 1; i >= 0; i--) {
            const s = list[i];
            if (s.shortRaw === undefined) continue;
            let winner = null, winnerIdx = -1;
            const wasBare = !s.shortEscape && this.validateAnchor(s.shortRaw, s.shortRaw);
            // 同源分组标题：全部出现点都在 UI 分组标题槽（含 section-key 比较位）
            // → 允许裸词全量替换，并标记跳过 enforceMixedAnchors 的代码位回退
            const sameBare = !wasBare && this.sameSourceBare(s.value, s, sameSource);
            if (wasBare || sameBare) {
                // 裸词第0候选：值不逃逸且裸词全部出现都在显示位 → 收敛为一条裸规则
                winner = s.shortRaw;
                if (sameBare) s.sameSourceBare = true;
            } else {
                // 最短优先：所有候选安全性等价（validateAnchor 要求每个命中都是显示位），
                // 选最短的即可——防止"先到先得"偏向 A/B 的巨型锚（整段 KV 表达式）。
                const cands = s.shortCandidates;
                const order = cands.map((_, idx) => idx)
                    .sort((a, b) => cands[a].length - cands[b].length);
                for (const idx of order) {
                    if (this.validateAnchor(cands[idx], s.shortRaw)) {
                        winner = cands[idx];
                        winnerIdx = idx;
                        break;
                    }
                }
                if (winner && winner.length > 1500) {
                    this.log(`  长锚警告: "${s.value}" 锚点 ${winner.length} 字符（建议人工检查是否有更细粒度形态）`);
                }
            }
            if (winner) {
                s.original = winner;
                delete s.shortRaw;
                delete s.shortEscape;
                delete s.shortCandidates;
                if (wasBare) bare++;
                else { anchored++; if (winnerIdx > 0) retried++; }
            } else {
                this.shortDrops.push({ value: s.value, context: s.context, span: s.span });
                list.splice(i, 1);
            }
        }
        const drops = this.shortDrops.length;
        this.log(`短词入库: 裸词 ${bare} | 上下文锚定 ${anchored}（换锚 ${retried}）| 无安全形态丢弃 ${drops} 条`);
        if (drops > 0) {
            this.log('  分诊清单（显示位短词，需人工构造锚点或确认放弃）:');
            for (const d of this.shortDrops.slice(0, 15)) {
                const ex = this.excerpt({ start: d.span[0], end: d.span[1] }, 36);
                this.log(`    "${d.value}" [${d.context}] …${ex.replace(/\s+/g, ' ')}…`);
            }
            if (drops > 15) this.log(`    …共 ${drops} 条`);
        }
    }

    /**
     * 混合位强制锚定（全量分类后、叶子提升之后调用）：
     * 字面量按「出现点」分类（显示位/代码位），但静态规则按原文全局替换——
     * 同一字符串既有显示位又有比较位时（如 No files found 的 r[0]==="…"），
     * 裸静态会连代码位一起翻掉，破坏 === 判断（比较左值常是 CLI 运行时英文数据）。
     * 短词已有此保护（isShortWord → 锚定裁决），多词字符串此前没有——此处分级补齐：
     *   同值存在代码位出现点 → 从显示位现场做结构锚定（最短优先；validateAnchor
     *   要求锚点每个命中都在显示位）→ 改写为锚定原文（只命中显示位）；
     *   锚不住（无法证明安全）→ 从候选中丢弃，进分诊清单人工处理。
     * 无代码位出现点的裸静态维持原状（全局替换安全）。
     */
    enforceMixedAnchors(list, ast) {
        // value → 出现点（path 含节点本身，兼容 buildShortAnchorCandidates 的栈约定）
        const byValue = new Map();
        for (const { node, ancestors } of collectStringLiteralNodesWithParent(ast)) {
            if (!byValue.has(node.value)) byValue.set(node.value, []);
            byValue.get(node.value).push({ node, path: [...ancestors, node] });
        }
        let anchored = 0;
        const drops = [];
        for (let i = list.length - 1; i >= 0; i--) {
            const s = list[i];
            if (s.regex || !s.span || !s.value) continue;
            const group = byValue.get(s.value);
            if (!group) continue;
            const reg = group.find((g) => g.node.span.start === s.span[0]);
            if (!reg || s.original !== reg.node.raw) continue; // 非裸形态（已锚定/模板）不动
            if (s.sameSourceBare) continue; // 同源分组标题裸词：代码位是与显示同源的 section-key 比较，已校验
            if (!group.some((g) => this.codeNodes.has(g.node))) continue; // 无代码位 → 裸替换安全
            // 锚点取显示位现场（注册点可能因先扫到而停在中性位）
            const target = group.find((g) => this.displaySpans.has(g.node.span.start)) || reg;
            const cands = this.buildShortAnchorCandidates(target.node, target.path);
            const order = cands.map((_, idx) => idx).sort((a, b) => cands[a].length - cands[b].length);
            let winner = null;
            for (const idx of order) {
                if (this.validateAnchor(cands[idx], target.node.raw)) {
                    winner = cands[idx];
                    break;
                }
            }
            if (winner) {
                s.original = winner;
                anchored++;
            } else {
                list.splice(i, 1);
                drops.push({ value: s.value, context: s.context, span: s.span });
            }
        }
        // 改锚后可能与既有条目同原文 → 首见去重（保持"原文不重复"不变量）
        const seen = new Set();
        const deduped = [];
        for (const e of list) {
            if (seen.has(e.original)) continue;
            seen.add(e.original);
            deduped.push(e);
        }
        list.length = 0;
        for (const e of deduped) list.push(e);

        this.mixedDrops = drops;
        if (anchored || drops.length) {
            this.log(`混合位锚定: 改锚 ${anchored} | 分诊丢弃 ${drops.length} 条（多词混合位无安全锚点）`);
            for (const d of drops.slice(0, 15)) {
                const ex = this.excerpt({ start: d.span[0], end: d.span[1] }, 36);
                this.log(`    "${d.value}" [${d.context}] …${ex.replace(/\s+/g, ' ')}…`);
            }
            if (drops.length > 15) this.log(`    …共 ${drops.length} 条`);
        }
        return { anchored, dropped: drops.length };
    }

    /** 字符串在给定上下文中的显示角色（null = 不是文案） */
    textContext(value, ctx) {
        if (ctx.display) {
            if (ctx.copyGate) {
                // 已解析容器（copyGate）：值多为小写开头的自然短语（"this project (just you)"），
                // 首字母大写门会整体误杀——改判「多词 或 像人话」；
                // 代码型单 token（save-form / utf8 / true）两门都过不了，仍被挡
                const v = String(value).trim();
                const copyish = /\s/.test(v) || isProseLike(value);
                return (isTranslatableText(value) && !isSystemPromptText(value) &&
                    isSoftText(value) && copyish) ? `prop:${ctx.prop}` : null;
            }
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
        // 叶子同样算显示位分类——不登记的话它自己的锚点校验会把自己判死
        if (context.startsWith('prop:')) this.displaySpans.add(node.span.start);
        // 显示位短词叶子：登记裁决元数据，提升时（全量分类已完成）统一裁决
        let shortMeta = null;
        if (context.startsWith('prop:') && isShortWord(node.value)) {
            shortMeta = {
                shortRaw: node.raw,
                shortEscape: this.hasValueEscape(),
                shortCandidates: this.buildShortAnchorCandidates(node),
            };
        }
        this.grouped.push({
            original: node.raw,
            value: node.value,
            chinese: '',
            context,
            span: [node.span.start, node.span.end],
            groupedBy: parent,
            ...(shortMeta || {}),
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
        // 已采纳为显示模板后，补登 ${...} 三元分支里的多词接续短语：
        // 动态正则把 ${...} 整体作 $1 原样保留，其中的自然短语
        //（如 ", or press Shift+Tab to switch"）不会被整链翻译，
        // 需作为独立静态候选登记，否则静默漏译。
        // 只收「含空白的多词自然短语」，单 token 代码值/级别参数一律不动，避免误伤既有规则。
        for (const e of exprs) {
            const branches = e.type === 'ConditionalExpression' ? [e.consequent, e.alternate] : [];
            for (const br of branches) {
                if (!br || br.type !== 'StringLiteral') continue;
                if (this.captured.has(br) || this.codeNodes.has(br)) continue;
                const v = br.value;
                if (!/\s/.test(v) || !isTranslatableText(v) || isSystemPromptText(v)) continue;
                this.captured.add(br);
                this.static.push({
                    original: br.raw, value: v, chinese: '',
                    context: 'prop:template-branch', span: [br.span.start, br.span.end],
                });
            }
        }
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
            if (!node || typeof node !== 'object') return;
            if (!node.type) {
                // 包装对象（ClassMethod.function 等）无 type：必须下钻，
                // 否则类方法体的散串进不了中性兜底
                for (const k of Object.keys(node)) {
                    if (k === 'span' || k === 'loc') continue;
                    const v = node[k];
                    if (Array.isArray(v)) for (const item of v) walk(item, insideCaptured);
                    else if (v && typeof v === 'object') walk(v, insideCaptured);
                }
                return;
            }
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

// ---------- json 母版生命周期（todayStr / renderCleanCatalogJson / mergeCleanIntoMaster） ----------

function todayStr(offsetDays = 0) {
    return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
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
/**
 * 条目在源码中的首命中跨度 {start,end,multi}；无命中 null。
 * static：indexOf（含第二次出现判定 multi）；regex：countRegexHits 窗口定位。
 */
function firstMatchSpan(src, entry) {
    if (!entry || !entry.original) return null;
    if (!entry.regex) {
        const first = src.indexOf(entry.original);
        if (first < 0) return null;
        const second = src.indexOf(entry.original, first + entry.original.length);
        return { start: first, end: first + entry.original.length, multi: second >= 0 };
    }
    const r = countRegexHits(src, entry.original, { maxHits: 2, needSample: false });
    if (!r.compileOk || r.hits === 0 || r.firstPos == null) return null;
    return { start: r.firstPos, end: r.firstPos + r.firstLen, multi: r.hits > 1 };
}

/** 整译判定：有中文译文且非 skip（noop 假译文——无中文——不算覆盖） */
function isTranslatedRule(e) {
    return !!e.chinese && !e.skip && /[㐀-鿿]/.test(e.chinese);
}
/** 待译判定：无译文且非 skip */
function isPendingRule(e) {
    return !e.chinese && !e.skip;
}
/** 首命中跨度缓存（同一轮合并内多处复用，避免重复全文定位） */
function makeSpanCacher(srcText) {
    const cache = new Map();
    return (e) => {
        let s = cache.get(e);
        if (s === undefined) {
            s = firstMatchSpan(srcText, e);
            cache.set(e, s);
        }
        return s;
    };
}

/**
 * 整译条目 E 是否真正覆盖条目 F（去重/追加拦截的覆盖判定）：
 * 翻译只替换「静态段」——捕获组是 $N 原样回插（内容英文保留，如语音重连的
 * $1 含 `, microphone muted`），F 自己的捕获组同理不被翻译。
 * 因此判定 = F 的命中落在 E 的命中内、且 F 的静态段（命中减去 F 的组）
 * 不与 E 的捕获组回插区重叠（重叠 = 那段会被 E 原样带回英文，F 仍需存在）。
 * 先决条件：spanE ⊇ spanF（调用方已做廉价预检）。
 */
function entryCoveredByTranslated(src, E, spanE, F, spanF) {
    // E 的首命中与组（绝对坐标）
    let eS, eE;
    const eGroups = [];
    if (E.regex) {
        let mE;
        try { mE = new RegExp(E.original).exec(src); } catch { return false; }
        if (!mE) return false;
        eS = mE.index;
        eE = mE.index + mE[0].length;
        for (let g = 1; g < mE.length; g++) {
            const cap = mE[g];
            if (cap == null || cap === '') continue;
            const rel = mE[0].indexOf(cap);
            if (rel >= 0) eGroups.push([eS + rel, eS + rel + cap.length]);
        }
    } else {
        eS = spanE.start;
        eE = spanE.end;
        // 静态 E 无组
    }
    // F 的命中与组（绝对坐标）
    let fS = spanF.start;
    let fE = spanF.end;
    const fGroups = [];
    if (F.regex) {
        let mF;
        try { mF = new RegExp(F.original).exec(src.slice(spanF.start)); } catch { return false; }
        if (!mF || mF.index !== 0) return false; // 对不齐首命中 → 保守不判覆盖
        fE = spanF.start + mF[0].length;
        for (let g = 1; g < mF.length; g++) {
            const cap = mF[g];
            if (cap == null || cap === '') continue;
            const rel = mF[0].indexOf(cap);
            if (rel >= 0) fGroups.push([fS + rel, fS + rel + cap.length]);
        }
    }
    if (!(fS >= eS && fE <= eE)) return false;
    // E 的译文若仍含 F 的原文 → E 没翻译它（两阶段设计里正则常重发英文、
    // 交给后置静态规则翻译）→ F 仍需要，不算覆盖
    if (E.chinese && E.chinese.includes(F.original)) return false;
    if (eGroups.length === 0) return true; // E 静态容器：整段被译文替换
    // F 的静态段 = [fS,fE) 减去 F 组；逐字符成段（区间仅数百字符）
    const inFGroup = (p) => fGroups.some(([s, e]) => p >= s && p < e);
    let pieceStart = -1;
    for (let p = fS; p <= fE; p++) {
        const outside = p === fE || !inFGroup(p);
        if (outside && pieceStart < 0) pieceStart = p;
        if (!outside && pieceStart >= 0) {
            // piece [pieceStart, p) — 检查是否撞上 E 组
            for (const [gs, ge] of eGroups) {
                if (pieceStart < ge && p > gs) return false;
            }
            pieceStart = -1;
        }
    }
    // 尾段 piece（静态 F 无组时整段就是一个 piece，循环内不会触发检查）
    if (pieceStart >= 0) {
        for (const [gs, ge] of eGroups) {
            if (pieceStart < ge && fE > gs) return false;
        }
    }
    return true;
}

/**
 * 新候选同站点冗余判定（追加拦截，与 dedupSameSite 同源逻辑）：
 *  规则1：存在整译容器 E 满足 spanE ⊇ spanT → 冗余
 *  规则2：同尾词、双未译、嵌套，且已有更短（或等长——已占位）形态 → 冗余
 * 用途：上轮去重删掉的候选会被扫描每轮重新提议——不拦截就会
 *   「追加 → 再删」永远抖动、日志永不幂等。
 * spanOf：makeSpanCacher 实例（跨调用复用）。
 */
function isRedundantFresh(t, list, spanOf, src) {
    const ts = spanOf(t);
    if (!ts || ts.multi) return false; // 无命中交给过期生命周期；多命中保守保留
    const contains = (a, b) => a && b && a.start <= b.start && b.end <= a.end;
    // 规则1：被整译容器覆盖（先跨度预检；再做静态段/回插区判定）
    for (const e of list) {
        if (e === t || !isTranslatedRule(e)) continue;
        const es = spanOf(e);
        if (!es || !contains(es, ts)) continue;
        if (src && entryCoveredByTranslated(src, e, es, t, ts)) return true;
    }
    // 规则2：同尾词嵌套且已有更短/等长占位形态
    if (!isPendingRule(t)) return false;
    const tail = trailingQuoted(t.original);
    if (!tail) return false;
    for (const e of list) {
        if (e === t || !isPendingRule(e)) continue;
        if (e.original.length > t.original.length) continue; // 只怕已有更短或等长
        const es = spanOf(e);
        if (!es || es.multi) continue;
        if (trailingQuoted(e.original) !== tail) continue;
        if (contains(es, ts) || contains(ts, es)) return true;
    }
    return false;
}

/**
 * 同站点去重：同一显示位常并存多种锚形态（长前缀/短前缀/静态包裹……——
 * 短词换锚、A0 中间锚引入后尤其常见）。按「首命中跨度包含关系」判定同站点：
 *
 *  规则1（整译容器覆盖）：F 单命中、非 skip，且存在整译条目 E（有译文且非 skip）
 *    满足 spanE ⊇ spanF → F 冗余删除（E 的译文覆盖 F 的全部显示内容）。
 *    skip 是人工决定，不参与删除；多命中条目可能还覆盖其它站点，不作 F。
 *  规则2（双未译嵌套留短）：F、E 均未译、单命中、同尾词（同一显示目标）、
 *    嵌套 → 留更短形态（改名影响面小、可读），删更长者；等长留索引靠前。
 *
 * 无命中条目不在此处理（交给过期生命周期）。返回 { list, removed }。
 */
function dedupSameSite(entries, src, externalSpanOf) {
    const n = entries.length;
    const spanOf = externalSpanOf || makeSpanCacher(src);
    const spans = new Array(n);
    const tails = new Array(n);
    for (let i = 0; i < n; i++) {
        tails[i] = trailingQuoted(entries[i].original);
        spans[i] = spanOf(entries[i]);
    }
    const contains = (a, b) => a && b && a.start <= b.start && b.end <= a.end;
    const translated = isTranslatedRule;
    const pending = isPendingRule;
    const drop = new Map(); // idx → keeper original（用于日志）

    // 规则1：被整译容器覆盖的单命中非 skip 条目
    // （先做廉价跨度预检——重叠才付正则验证成本；正则容器须额外证明 F 不落在
    //   捕获组回插区，$N 原样回插的内容仍是英文）
    for (let f = 0; f < n; f++) {
        const F = entries[f];
        if (F.skip || !spans[f] || spans[f].multi) continue;
        for (let e = 0; e < n; e++) {
            if (e === f || !translated(entries[e])) continue;
            const E = entries[e];
            if (!contains(spans[e], spans[f])) continue;
            if (!entryCoveredByTranslated(src, E, spans[e], entries[f], spans[f])) continue;
            drop.set(f, E.original);
            break;
        }
    }
    // 规则2：双未译、单命中、同尾词、嵌套 → 留短
    for (let f = 0; f < n; f++) {
        if (drop.has(f)) continue;
        const F = entries[f];
        if (!pending(F) || !spans[f] || spans[f].multi || !tails[f]) continue;
        for (let e = f + 1; e < n; e++) {
            if (drop.has(e)) continue;
            const E = entries[e];
            if (!pending(E) || !spans[e] || spans[e].multi || tails[e] !== tails[f]) continue;
            if (!contains(spans[e], spans[f]) && !contains(spans[f], spans[e])) continue;
            // 嵌套同目标：留短；等长留索引小（f < e）
            const longer = F.original.length > E.original.length ? f : e;
            const keeper = longer === f ? e : f;
            drop.set(longer, entries[keeper].original);
            if (longer === f) break; // f 已删，跳出内层
        }
    }
    if (drop.size === 0) return { list: entries, removed: [] };
    const removed = [];
    const list = entries.filter((e, idx) => {
        if (drop.has(idx)) {
            removed.push({ original: e.original, kept: drop.get(idx) });
            return false;
        }
        return true;
    });
    return { list, removed };
}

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
            // 存在性反查：静态条目搜原文；正则条目搜模式里最长静态片段（解转义后 ≥6 字符，
            // 过短易误报存活）——手工补的正则规则（提取器盲区）同样不会被误标过期。
            // 巨型整链正则（锚点=整段代码，如插件列表 children:...map 整链）例外：
            // 片段法会误豁免——片段（children: 等）永远在，整链却已随版本改名失配 → 死重永不过期。
            // 改用完整匹配判定：整链在当前源码命中才算存在；数量个位数，3MB 全扫代价可忽略。
            const GIANT_REGEX_LEN = 4000;
            const presentInSource = t.regex
                ? (() => {
                    if (t.original.length > GIANT_REGEX_LEN) {
                        try { return new RegExp(t.original).test(srcText); } catch { return false; }
                    }
                    const lit = longestLiteralRun(t.original);
                    return lit.length >= 6 && srcText.includes(lit);
                })()
                : srcText.includes(t.original);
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
    let inherited = 0;
    let blocked = 0;
    const spanOf = makeSpanCacher(srcText);
    for (const t of fresh.translations) {
        if (known.has(t.original)) continue;
        // 同站点冗余拦截：上轮去重删掉的候选会被扫描每轮重新提议——
        // 不在此拦截就会「追加 → 再删」永远抖动、日志永不幂等
        if (isRedundantFresh(t, merged, spanOf, srcText)) {
            blocked++;
            continue;
        }
        // 译文继承：同尾词旧条目（多为前缀失效被标过期的旧锚点）把译文传下来
        if (!t.regex && !t.chinese) {
            const zh = inheritChineseByTail(t.original, master.translations);
            if (zh) {
                t.chinese = zh;
                inherited++;
            }
        }
        merged.push(t);
        appended++;
    }

    // 同站点去重：同一显示位的多种锚形态只留最优（整译容器优先 > 双未译留短）
    const dedup = dedupSameSite(merged, srcText, spanOf);
    const finalList = dedup.list;

    master.translations = finalList;
    master.version = version;
    master.updatedAt = today;
    master.source = bundlePath;
    master.note = '母版目录：以最近一次 --clean 识别为基准精准合并（译文/skip 保留；识别不到且原文在源码中也不存在才标 expireAt，removeAt=expireAt+40 天到期删除；原文仍在源码属提取盲区不标过期；新候选追加末尾；同站点多锚形态按命中重叠去重只留最优）。regex.original 为正则模式，sample 为该模式首次命中的原文。';
    const staticN = finalList.filter((t) => !t.regex).length;
    master.counts = {
        total: finalList.length,
        static: staticN,
        dynamic: finalList.length - staticN,
        dynamicWithSample: finalList.filter((t) => t.regex && t.sample != null).length,
    };
    // 保留母版原有行尾（LF/CRLF），避免整文件行尾翻转造成海量 diff
    const eol = raw.includes('\r\n') ? '\r\n' : '\n';
    fs.writeFileSync(masterPath, JSON.stringify(master, null, 2).replace(/\n/g, eol) + eol);
    return {
        kept, blind, cleared, stamped, missingKept, removed, appended, inherited, blocked,
        deduped: dedup.removed.length,
        dedupSamples: dedup.removed.slice(0, 3).map((r) => `${r.original.slice(0, 50)}… ⇐ ${r.kept.slice(0, 40)}…`),
        total: finalList.length,
    };
}


// ---------- 共享提取流水线（生产 main 与回归测试共用） ----------

/**
 * 从源码提取候选：不读文件、不写文件、不合并母版。
 * 生产 main() 与 test/*.test.js 共用这一条流水线——快照测试锁定的就是这段行为。
 * 任何提取规则的改动，若改变了候选集合，都会让快照 diff 显现。
 *
 * @param {string} src 原始 bundle 文本
 * @param {{quiet?: boolean}} opts quiet=true 时抑制进度日志
 * @returns {{staticList: Array, dynList: Array, ex: Extractor, ast: any, stats: object}}
 */
function extractFromSource(src, opts = {}) {
    const log = opts.quiet ? () => {} : (...a) => console.log(...a);
    const stats = {};

    const t0 = Date.now();
    let ast;
    try {
        ast = parseSync(src, { syntax: 'ecmascript', isModule: false });
    } catch (e) {
        log('script 模式解析失败，改用 module 模式...');
        ast = parseSync(src, { syntax: 'ecmascript', isModule: true });
    }
    stats.parseMs = Date.now() - t0;

    const ex = new Extractor(src, { log });
    ex.buildScopes(ast);
    ex.walk(ast, null, {});
    ex.neutralPass(ast);
    // 短词锚点校验必须在全量分类（walk/neutralPass）之后、静态去重之前：
    // 同一短词不同显示上下文靠不同锚点区分，先去重会丢上下文
    ex.validateShortAnchors(ast);
    stats.elementCalls = ex.elementCalls;
    stats.constantRefs = ex.constantRefs;
    stats.shortDrops = ex.shortDrops.length;

    // ---------- 全量叶子对账 ----------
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
    stats.literalNodes = literalNodes.length;
    stats.unaccountedProse = unaccountedProse.length;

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
        log(`动态校验: ${dynList.length} 条（锚点窗口）${Date.now() - tVal}ms`);
    }
    stats.dynBeforeLeafPromote = dynList.length;

    // ---------- 复合结构叶子提升 ----------
    {
        const adopted = new Set(
            dynList
                .filter((d) => d.hits > 0 && hasStrongStaticAnchor(d.segments || []))
                .map((d) => d.regex)
        );
        const byOriginal = new Map(staticList.map((s) => [s.original, s]));
        let promoted = 0, leafNoForm = 0, leafDup = 0;
        for (const leaf of ex.grouped) {
            if (adopted.has(leaf.groupedBy)) continue;
            let original = leaf.original;
            if (leaf.shortRaw !== undefined) {
                let winner = null;
                if (!leaf.shortEscape && ex.validateAnchor(leaf.shortRaw, leaf.shortRaw)) {
                    winner = leaf.shortRaw;
                } else {
                    for (const c of leaf.shortCandidates) {
                        if (ex.validateAnchor(c, leaf.shortRaw)) { winner = c; break; }
                    }
                }
                if (!winner) { leafNoForm++; continue; }
                original = winner;
            }
            if (byOriginal.has(original)) { leafDup++; continue; }
            const entry = {
                original,
                value: leaf.value,
                chinese: '',
                context: leaf.context,
                span: leaf.span,
            };
            staticList.push(entry);
            byOriginal.set(original, entry);
            promoted++;
        }
        stats.leafPromoted = promoted;
        stats.leafNoForm = leafNoForm;
        stats.leafDup = leafDup;
        if (promoted > 0 || leafNoForm > 0 || leafDup > 0) {
            log(`叶子提升: ${promoted} 条（父动态规则未被采纳）` +
                (leafDup > 0 ? ` | 已有同形态 ${leafDup}` : '') +
                (leafNoForm > 0 ? ` | 短词叶子丢弃 ${leafNoForm} 条（无安全形态）` : ''));
        }
    }

    // ---------- 混合位强制锚定（显示位+代码位同值 → 锚到显示位 / 分诊） ----------
    {
        const mixed = ex.enforceMixedAnchors(staticList, ast);
        stats.mixedAnchored = mixed.anchored;
        stats.mixedDropped = mixed.dropped;
    }

    // ---------- 锚点正则化（前缀含压缩变量 → 捕获组，改名免疫） ----------
    {
        const convCtx = {
            src,
            byteStart: ex.byteStart,
            displaySpans: ex.displaySpans,
            litByStart: ex._litByStart,
        };
        let conv = 0;
        for (let i = staticList.length - 1; i >= 0; i--) {
            const s = staticList[i];
            if (s.regex || SINGLE_QUOTED.test(s.original) || s.original.startsWith('`')) continue;
            const r = convertAnchorToRegex(s.original, s.chinese, convCtx);
            if (!r) continue;
            staticList.splice(i, 1);
            dynList.push({
                regex: r.pattern,
                flags: 'g',
                chinese: r.chinese,
                context: s.context,
                span: s.span,
                hits: r.hits,
                sample: r.sample,
                segments: r.segments,
            });
            conv++;
        }
        stats.anchorConverted = conv;
        if (conv > 0) {
            log(`锚点正则化: ${conv} 条（前缀含压缩变量 → 捕获组正则，改名免疫）`);
        }
    }

    stats.staticFinal = staticList.length;
    stats.dynFinal = dynList.length;
    return { staticList, dynList, ex, ast, stats };
}

// ---------- 判定轨迹解释（--explain） ----------

/** 带祖先链收集所有 StringLiteral 节点（判定原因需要跨层上下文，如 IPC 字段） */
function collectStringLiteralNodesWithParent(ast) {
    const out = [];
    (function walk(node, ancestors) {
        if (!node || typeof node !== 'object') return;
        if (!node.type) {
            for (const k of Object.keys(node)) {
                if (k === 'span' || k === 'loc') continue;
                const v = node[k];
                if (Array.isArray(v)) v.forEach((x) => walk(x, [...ancestors, node]));
                else if (v && typeof v === 'object') walk(v, [...ancestors, node]);
            }
            return;
        }
        if (node.type === 'StringLiteral') out.push({ node, ancestors });
        for (const k of Object.keys(node)) {
            if (k === 'span' || k === 'loc') continue;
            const v = node[k];
            if (Array.isArray(v)) v.forEach((x) => walk(x, [...ancestors, node]));
            else if (v && typeof v === 'object') walk(v, [...ancestors, node]);
        }
    })(ast, []);
    return out;
}

/**
 * 给一个代码位节点推断"为什么不是文案"的原因标签。
 * 依据祖先链现场判定（Extractor 的 codeNodes 只存节点、不存原因）——
 * 向上追溯以识别 IPC 字段等跨层结构：sendRequest({type:"..."}) 的 value
 * 直接父是 KeyValueProperty，IPC 调用在更上层。
 */
function codeReasonFor(node, ancestors) {
    const parent = ancestors[ancestors.length - 1];
    if (!parent) return 'code-context';
    const calleeName = (c) => {
        if (!c) return '';
        if (c.type === 'Identifier') return c.value || c.name || '';
        if (c.type === 'MemberExpression' && c.property) return c.property.value || c.property.name || '';
        return '';
    };

    // 跨层：祖先里出现 IPC 调用 → 协议值（最优先，最具体的判定）
    for (let i = ancestors.length - 1; i >= 0; i--) {
        const a = ancestors[i];
        if (a.type !== 'CallExpression') continue;
        const name = calleeName(a.callee);
        if (IPC_CALLS.has(name)) return `ipc-field（${name} 协议字段）`;
    }
    // 跨层：祖先里出现比较运算 → 逻辑值
    for (let i = ancestors.length - 1; i >= 0; i--) {
        const a = ancestors[i];
        if (a.type === 'BinaryExpression' && CMP_OPS.has(a.operator)) return `comparison（${a.operator} 比较值）`;
    }
    if (parent.type === 'KeyValueProperty' && parent.key === node) return 'object-key（对象键名）';
    if (parent.type === 'MemberExpression') return 'member-property（成员属性名）';
    if (parent.type === 'CallExpression') {
        const name = calleeName(parent.callee);
        if (ELEMENT_TAGS.has(node.value)) return 'element-tag（元素标签名）';
        return `call-arg（${name || '匿名函数'} 的实参，代码位）`;
    }
    if (isPathData(node.value)) return 'svg-path（SVG 路径数据）';
    if (staticDropReason(node.value)) return staticDropReason(node.value);
    return 'marked-code（被判定为逻辑上下文）';
}

/**
 * 形态过滤原因：字符串没进候选、也没被显式标代码时，说明是文本形态本身被过滤。
 * 复用公开的判定函数，给出人能读懂的原因，而不是重新发明规则。
 */
function shapeReason(value) {
    if (isSystemPromptText(value)) return 'system-prompt（系统提示词形态）';
    if (isPathData(value)) return 'svg-path（SVG 路径数据）';
    if (staticDropReason(value)) return `${staticDropReason(value)}（短词/快捷键/标记/连接词被丢弃）`;
    if (!isTranslatableText(value)) return 'not-translatable（URL/颜色/标识符/纯符号等形态）';
    if (isShortWord(value)) return 'neutral-short-word（中性位短词不裸入库）';
    return 'neutral-position（中性位且非像人话文案）';
}

/**
 * 解释一个字符串在提取管线里的判定轨迹。
 *
 * 不重新跑判定逻辑——复用 extractFromSource 的产物（staticList / dynList / ex 的判定集合），
 * 对每个出现点给出结论与依据。
 *
 * @param {string} src 源码 bundle
 * @param {string} query 要查询的字符串值（不含引号）
 * @param {{quiet?:boolean}} opts
 * @returns {{query:string, occurrences:number, verdict:string, details:Array}}
 */
function explainString(src, query, opts = {}) {
    const { staticList, dynList, ex, ast } = extractFromSource(src, opts);

    // 静态候选按 span.start 索引，精确判定某个出现点是否入库
    const staticBySpan = new Map();
    for (const s of staticList) {
        if (s.span) staticBySpan.set(s.span[0], s);
    }
    // 短词丢弃清单按 value 计数（span 结构不稳定，按值聚合足够）
    const dropCount = new Map();
    for (const d of ex.shortDrops) dropCount.set(d.value, (dropCount.get(d.value) || 0) + 1);
    // 动态候选：sample 是首次命中原文，用它判断 query 是否被某条正则覆盖
    const dynamicCovering = dynList.filter((d) =>
        d.sample && d.sample.includes(query)
    ).map((d) => ({ regex: d.regex, hits: d.hits, sample: d.sample }));

    const nodes = collectStringLiteralNodesWithParent(ast)
        .filter(({ node }) => node.value === query);

    const details = nodes.map(({ node, ancestors }) => {
        const start = node.span && node.span.start;
        const st = staticBySpan.get(start);
        let kind, reason;
        if (st) {
            kind = 'display';
            reason = `显示位候选 [${st.context}]${st.chinese ? `（译文：${st.chinese}）` : ''}`;
        } else if (ex.codeNodes.has(node)) {
            kind = 'code';
            reason = codeReasonFor(node, ancestors);
        } else if (dropCount.has(query)) {
            kind = 'short-drop';
            reason = 'display-short-word（短词无安全形态，进分诊清单）';
        } else {
            kind = 'filtered';
            reason = shapeReason(node.value);
        }
        return { span: start, kind, reason, excerpt: ex.excerpt(node.span, 50) };
    });

    let verdict;
    if (details.some((d) => d.kind === 'display')) verdict = 'translatable';
    else if (dynamicCovering.length > 0) verdict = 'dynamic-covered';
    else if (details.some((d) => d.kind === 'short-drop')) verdict = 'needs-triage';
    else if (details.some((d) => d.kind === 'code')) verdict = 'code-only';
    else if (details.length > 0) verdict = 'filtered-out';
    else verdict = 'not-found';

    return {
        query,
        occurrences: nodes.length,
        verdict,
        dynamicMatches: dynamicCovering,
        details,
    };
}

// ---------- 覆盖率指标 ----------

/**
 * 由母版合并统计计算"提取覆盖率"——衡量本轮提取器对母版条目的召回情况。
 * 趋势化后可提前发现"上游改版导致提取器大面积失明"，而不是等发版后漏翻几百条。
 *
 * @param {object} m mergeCleanIntoMaster 返回的统计
 * @returns {{masterTotal:number, detected:number, blind:number, newlyExpired:number, recallRate:number}}
 */
function computeCoverage(m) {
    if (!m) return null;
    const detected = m.kept + m.cleared;           // 本轮识别到的母版条目
    const blind = m.blind;                         // 未识别但源码仍在（提取盲区，不标过期）
    const newlyExpired = m.stamped;                // 本轮新标记过期（真缺失候选）
    // 覆盖率只衡量"源码里有的条目，扫描器找到了多少"——
    // 过期条目（上游已删）不在源码里，扫描器不可能找到，不进分母
    const accounted = detected + blind;
    return {
        masterTotal: m.total,
        detected,
        blind,
        newlyExpired,
        recallRate: accounted > 0 ? detected / accounted : 1,
    };
}

// ---------- 主流程 ----------

function main() {
    const args = parseArgs(process.argv);

    // --ver 按版本解析扩展目录（支持 "340" / "2.1.340"，有无平台后缀均可）
    if (!args.file && args.ver) {
        const want = /^\d+$/.test(args.ver) ? `2.1.${args.ver}` : args.ver;
        let resolved = null;
        for (const dir of args.extDirs) {
            if (!fs.existsSync(dir)) continue;
            for (const name of fs.readdirSync(dir)) {
                if (!(name === `anthropic.claude-code-${want}` || name.startsWith(`anthropic.claude-code-${want}-`))) continue;
                const bundle = path.join(dir, name, 'webview', 'index.js');
                if (fs.existsSync(bundle)) { resolved = bundle; break; }
            }
            if (resolved) break;
        }
        if (!resolved) {
            console.error(`✗ 未找到已安装的 Claude Code ${want} 扩展（或其 webview/index.js）`);
            process.exit(1);
        }
        args.file = resolved;
        console.log(`指定版本: ${want} → ${resolved}`);
    }

    // 默认 = 母版合并模式（识别 → --clean → 合并 translations/built-in.json）
    args.clean = true;
    args.merge = true;
    if (!args.jsonOut) args.jsonOut = path.join(__dirname, '..', 'translations', 'built-in.json');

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
        // --file 指定时从路径解析版本号（anthropic.claude-code-X.Y.Z，有无平台后缀均可）
        const m = String(bundlePath).match(/anthropic\.claude-code-(\d+\.\d+\.\d+)/i);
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

    // --explain：只解释判定轨迹，不写母版、不做合并
    if (args.explain !== null) {
        const result = explainString(src, args.explain, { quiet: true });
        console.log('\n========== 判定轨迹 ==========');
        console.log(`查询:     ${JSON.stringify(result.query)}`);
        console.log(`出现次数: ${result.occurrences}`);
        console.log(`结论:     ${result.verdict}`);
        if (result.dynamicMatches.length) {
            console.log(`动态正则覆盖（${result.dynamicMatches.length}）:`);
            for (const m of result.dynamicMatches) {
                console.log(`  ${m.regex}  hits=${m.hits}`);
            }
        }
        if (result.details.length) {
            console.log('出现点:');
            for (const d of result.details) {
                console.log(`  [${d.kind}] ${d.reason}`);
                if (d.excerpt) console.log(`      …${d.excerpt}…`);
            }
        }
        return;
    }

    // 提取流水线（与回归测试共用同一实现，见 extractFromSource）
    const { staticList, dynList } = extractFromSource(src);


    // ---------- 干净识别模式（--clean）----------
    // 只输出候选清单：chinese 全空、不合并旧目录、不写 JS。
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
            console.log(`输出: ${path.relative(process.cwd(), jsonPath)}（母版合并：识别保留 ${mergeStats.kept} / 盲区豁免 ${mergeStats.blind} / 清除过期 ${mergeStats.cleared} / 标过期 ${mergeStats.stamped} / 已标过期 ${mergeStats.missingKept} / 到期删除 ${mergeStats.removed} / 追加新增 ${mergeStats.appended} / 冗余拦截 ${mergeStats.blocked} / 译文继承 ${mergeStats.inherited} / 同站点去重 ${mergeStats.deduped} → 总计 ${mergeStats.total}）`);
            if (mergeStats.deduped > 0) {
                for (const s of mergeStats.dedupSamples) console.log(`  去重: ${s}`);
            }
            const cov = computeCoverage(mergeStats);
            console.log(`提取覆盖率: ${(cov.recallRate * 100).toFixed(1)}%（识别 ${cov.detected} / 盲区豁免 ${cov.blind} / 本轮新过期 ${cov.newlyExpired} / 母版 ${cov.masterTotal} 条）`);
        } else {
            console.log(`输出: ${path.relative(process.cwd(), jsonPath)}（chinese 全空）`);
        }
        return;
    }

}

if (require.main === module) {
    main();
}
module.exports = {
    Extractor,
    extractFromSource,
    explainString,
    computeCoverage,
    isTranslatableText,
    isProseLike,
    isShortWord,
    isSystemPromptText,
    isPathData,
    staticDropReason,
    looksMinifiedIdent,
    classifyRisk,
    inheritChineseByTail,
    countRegexHits,
    firstMatchSpan,
    dedupSameSite,
    isRedundantFresh,
    makeSpanCacher,
    longestLiteralRun,
    convertAnchorToRegex,
    buildAnchorPattern,
    trailingQuoted,
    SINGLE_QUOTED,
};

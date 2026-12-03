/**
 * 噪声与跳过类别判定（extract-ast.js 与 check-residual.js 共用）。
 * 单一事实来源：提取端用它把噪声挡在候选之外，残留扫描端用它过滤报告。
 */

// SVG 路径、viewBox 坐标、CSS module 哈希类名、标签/图标 PascalCase 名、
// 键码、正则字符类、CSS 变量、斜杠命令等——压缩产物里的非文案形态。
const NOISE_PATTERNS = [
    /^M[0-9 .,CLVHAZmM-]{3,}$/,                      // SVG path 数据
    /^[0-9 .,-]+$/,                                   // 纯数字/坐标/小数
    /^[a-z]+_[A-Za-z0-9]{5,9}$/,                      // CSS module 哈希（text_gLTllw）
    /^[A-Z][a-z]+(?:[A-Z][a-z]+)+$/,                  // PascalCase 标识符（BookmarkLarge）
    /^(?:aria-|data-)[a-z-]+$/,                       // 属性名
    /^\/[a-z][a-z0-9-]+$/,                            // 斜杠命令（/remote-control）
    /^(?:var\(--|currentColor|evenodd|crispEdges|inherit|linear-gradient)/,
    /^(?:Alt|Ctrl|Cmd|Shift|Meta|Esc|Tab|Enter|Space|Backspace|Arrow(?:Up|Down|Left|Right)|Home|End|PageUp|PageDown|Win|Mac|⌘|⇧)(?:[+ ].*)?$/,
    /\[[^\]]{0,60}(?:[A-Za-z]-[A-Za-z0-9]|\\[dswDSW]|[0-9]-[0-9])[^\]]{0,60}\]/, // 正则字符类（A-Za-z0-9）
    /^(?:gfm|meta)\.[A-Za-z.]+$/,                     // remark/monaco 分类名
    /^(?:Arabic|Syriac|Nko|Mongolian|Devanagari|Bengali|Gurmukhi|Gujarati|Oriya|Tamil|Telugu|Kannada|Malayalam|Sinhala|Myanmar|Khmer|Tibetan|Tifinagh)(?: [A-Z][a-z]+)+$/, // 文字系统名单
    /^[a-z]{1,3}$|^[a-z]{2,4}[0-9]+$/,                // 短标识符碎片
];

// 模型指令 / 库内部错误前缀：面向模型或开发者日志，永远不是 UI 文案。
// 与 IPC 保护同理：这些字符串翻了要么污染发给模型的指令，要么毫无收益。
const SKIP_PREFIXES = [
    /^(?:The user (?:answered|responded|did not|doesn't want to proceed|doesn't want to take)|REMINDER:|\[SYSTEM NOTIFICATION|\[SCHEDULED TASK|\[Tool call|Continue the conversation|After completing your current task|If you believe|In CLAUDE\.md, remember|To tell you how to proceed|# Claude in Chrome|Add task-specific tools|\. Control tags below|\. Read the answers carefully| ?Activity (?:in|was observed)| ?Note: reading files| ?If you have other tasks| ?It cannot answer sooner|Your questions have been answered|Failure scenario:| ?The session is now working in the worktree| ?This message was delivered by your host| ?Note: The user)/,
    /^(?:Expected (?:a string|character|substring|node|`jsx|`jsxs|`jsxDEV|function, string|find and replace)|Cannot (?:create regex|serialize|call `|` )|Attempt to (?:write outside|access memory|allocate)|Buffer size|Buffer\.write|BigInt not supported|Invalid string\. Length|Invalid code point|Integers must be within|Argument must be a Buffer|First argument must be|Signal listener|A schema callback|React\.(?:Children|cloneElement)|Monaco did not load|Failed to (?:typeset math|load math rendering|parse the (?:session list filter seed|collapsed panel sections seed|refresh MCP server))|Further (?:failures|message-processing)|End of comment missing|Unexpected combined|Trying to access beyond|Read a (?:key|index|code point|match|part)|Out of range index|Index out of range|The value "|The "path" argument|The "string" argument|The "buf1"|The "value" argument|Setting `|Dynamic require of|Minified React error|Amazon Bedrock|Google Vertex AI|Microsoft Foundry|A3T\|AKIA|AWS\|GOOGLE)/,
];

function isNoiseText(value) {
    const v = value.trim();
    if (v.length < 2) return true;
    if (!/[A-Za-z]{2}/.test(v)) return true;          // 无 ≥2 连续字母（数字/符号/单字母）
    return NOISE_PATTERNS.some((re) => re.test(v));
}

function isSkipCategory(value) {
    const v = value.trim();
    return SKIP_PREFIXES.some((re) => re.test(v));
}

/** ${xxx} 归一化：minifier 每版都改变量名，比对前统一成 ${} */
function normalizePlaceholders(s) {
    return s.replace(/\$\{[^{}]*\}/g, '${}');
}

module.exports = { isNoiseText, isSkipCategory, normalizePlaceholders };

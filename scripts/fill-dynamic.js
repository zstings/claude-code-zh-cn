#!/usr/bin/env node
/**
 * 动态正则草稿的译文灌入（一次性脚本，可重复运行）。
 * 每条 [原文唯一子串, 中文替换串]；按子串在 original 中唯一匹配，匹配不唯一则报错不写入。
 * 中文替换串中的 $1/$2 引用捕获组，静态代码拓扑（逗号/引号/反引号）与原匹配保持一致。
 */
const fs = require('fs');
const path = require('path');

const catalogPath = path.join(__dirname, '..', 'translations', 'built-in.js');

// 库内部错误 / CSS 值 / 类名：按用户决策不翻译（报错信息无所谓；CSS 翻了会坏）
const SKIP_KEYS = [
    'is invalid for option', 'Dynamic require of', 'Minified React error',
    'Attempt to allocate Buffer', 'invalid for argument', 'path" argument must be',
    'requires `path` to be set', 'frozen processor', 'for `children` prop',
    'options.fence', 'options.quote', 'options.emphasis', 'options.bullet"',
    'options.bulletOther', 'to be different', 'options.bulletOrdered',
    'options.rule"', 'options.listItemIndent', 'options.strong',
    'options.ruleRepetition', 'ForwardRef\\(', 'React.cloneElement',
    '"<Buffer ', 'without `parser`', 'without `compiler`', 'Expected node, got',
    'auto calc\\(', 'language-([', 'Show ([\\w$]', // aria 里的嵌套英文分支，翻了会中英混杂
];

// [唯一子串, 中文替换串] —— 高危 33 条 + 中危 11 条 + 低危 16 条 + 2 条属性段
const PAIRS = [
    // ===== 高危（语序重排/多占位符/复数三元） =====
    ['Couldn’t fork the session: ([', '`无法派生会话：$1`'],
    ['Yes, allow ",([', '"是的，允许 ",$1,$2,$3,$4'],
    ['isn\'t in your copy of "', '`此插件不在你本地的"$1"中。`'],
    ['`Open ([', '`打开 $1`'],
    ['You\'re now using usage credits', '`你现在正在使用用量额度$1`'],
    ['Thought for ([', '`思考 $1 秒`'],
    ['too large to read at once', '`文件过大，无法一次性读取（$1）。`'],
    ['," more ",([', '"还有 $1 项 ",$2,$3'],
    ['Links outside, to ', '"外部链接，指向 ",$1'],
    ['Inserts a ', '"插入 ",$1," 单元格"," ",$2'],
    ['Replaces cell ', '"将单元格 ",$1," 替换为 ",$2," 单元格"'],
    ['," cell ",([', '$1," 单元格 ",$2'],
    ['Held for your review', '$1,"已暂存待你确认。在终端会话中运行 /settings-review 以应用。"'],
    ['Prompt from ([', '`来自 $1 的提示`'],
    ['requesting permission to ([^,"\'`]{1,60}?)`', '`Claude 正在请求权限：$1`'],
    ['requesting permission to ([^,"\'`]{1,60}?)\\.`', '`Claude 正在请求权限：$1。`'],
    ['Waiting for your permission', '"正在等待你的授权",$1,"。请在会话的权限卡片中确认。"'],
    ['could not be parsed, so hooks', '$1," 无法解析，其中定义的钩子不会显示且不会运行。"'],
    ['Safe mode: hooks from settings files are suspended',
        '"安全模式：设置文件中的钩子已挂起，本次会话不会运行",$1,"；由 /goal、agents 和 skills 创建的会话级钩子仍会运行。设置更改会保存，但在安全模式关闭前不会加载。"," ",$2," 以重新启用。"'],
    ['Bare mode: hooks from settings files',
        '"裸模式：设置文件、插件和受管策略中的钩子已停用，本次会话不会运行；由 /goal、agents 和 skills 创建的会话级钩子仍会运行。 ",$1," 以重新启用。"'],
    ['Saved to ([', '`已保存到 $1 设置。若更改尚未显示，说明 Claude Code 仍在重新读取设置；重新打开此对话框即可查看。`'],
    ['Couldn’t save the file', '`无法保存文件：$1`'],
    ['Now using browser "', '`Chrome 操作现已改用浏览器"$1"。`'],
    ['" and access to ",([', '"，以及访问 ",$1'],
    [', and access to ",([', '"，以及访问 ",$1'],
    ['Yes, allow access to ', '"是的，允许访问 ",$1,$2,$3,$4'],
    ['no speech recognized for', '`听写已停止：$1 秒内未识别到语音。已保留你目前的文本。`'],
    ['-minute limit', '`听写已达 $1 分钟上限，自动停止。已保留你目前的文本。`'],
    ['," to switch"', '$1,$2,$3," 以切换"'],
    ['Stay in ([', '`保持在 $1`'],
    [') on`', '`开启全部 $1 项`'],
    ['isn\'t in "([', '`此插件不在"$1"中。`'],

    // ===== 中危 =====
    ['isn’t the character it looks like', '`U+$1 是外形相似的其他字符。`'],
    ['If you continue, ([', '`如果继续，$1 将在未经再次询问的情况下消耗用量额度。`'],
    ['Prompt cache likely expired', '`提示缓存可能已过期（空闲 $1）。`'],
    ['Environment variables must be KEY=value', '`环境变量必须为 KEY=value 格式（第 $1 行）。`'],
    ['Headers must be ', '`请求头必须为"Header-Name: value"格式（第 $1 行）。`'],
    ['Something went wrong while ', '`执行 $1 时出现问题。`'],
    ['`Install "', '`安装"$1"…`'],
    [') off`', '`关闭全部 $1 项`'],
    ['," blank lines"', '$1," 空行"'],
    ['," directories"', '$1," 个目录"'],

    // ===== 低危（尾部占位符，线性替换） =====
    ['Couldn’t rewind code: ([', '`无法回退代码：$1`'],
    ['The change may not be saved: ([', '`更改可能未保存：$1`'],
    ['Invalid input: expected ([', '`输入无效：应为 $1`'],
    ['Invalid discriminator value', '`判别值无效。应为 $1`'],
    ['Image blocked: ([', '`图片已被屏蔽：$1`'],
    ['"Allow ",([', '"允许 ",$1'],
    ['"Deletes cell ",([', '"删除单元格 ",$1'],
    ['"Unsupported content type: ",([', '"不支持的内容类型：",$1'],
    ['`Collapse ([', '`折叠 $1`'],
    ["Couldn't switch browser: ([", '`无法切换浏览器：$1`'],
    ['Couldn’t add the rule: ([', '`无法添加规则：$1`'],
    ['None is working · ([', '`无一在运行 · $1`'],
    ['Use bypass permissions ([', '`使用绕过权限 $1`'],
    ['"Remote Control error: ",([', '"远程控制错误：",$1'],
    ['Couldn’t restart Claude', '`无法重启 Claude：$1`'],
    ['Couldn’t open the file: ([', '`无法打开文件：$1`'],
];

const lines = fs.readFileSync(catalogPath, 'utf8').split('\n');
const rules = []; // {lineIndex, rule}
for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t.startsWith('{"original"')) continue;
    try {
        const r = JSON.parse(t.replace(/,$/, '')); // 去掉行尾逗号（JSON.parse 拒绝尾逗号）
        if (r.regex && r.original && !r.chinese) rules.push({ lineIndex: i, rule: r });
    } catch (e) { /* 跳过非规则行 */ }
}

let applied = 0;
const skipped = [];
const ambiguous = [];
const unmatched = [];

for (const [key, chinese] of PAIRS) {
    const hits = rules.filter((r) => r.rule.original.includes(key));
    if (hits.length === 0) { unmatched.push(key); continue; }
    if (hits.length > 1) { ambiguous.push({ key, count: hits.length }); continue; }
    const r = hits[0].rule;
    r.chinese = chinese;
    delete r.context; delete r.hits; delete r.risk; delete r.riskReason;
    lines[hits[0].lineIndex] = '        ' + JSON.stringify(r) + ',';
    applied++;
}

// 标记跳过的库内部错误（保留草稿状态，等待 scanIgnore 分诊）
for (const r of rules) {
    if (r.rule.chinese) continue;
    if (SKIP_KEYS.some((k) => r.rule.original.includes(k))) skipped.push(r.rule.original);
}

fs.writeFileSync(catalogPath, lines.join('\n'));
console.log(`译文灌入: ${applied} / ${PAIRS.length} 对`);
console.log(`跳过(库内部错误/CSS/类名，待 scanIgnore 分诊): ${skipped.length} 条`);
if (ambiguous.length) {
    console.log('⚠ 子串匹配到多条，未写入:');
    for (const a of ambiguous) console.log('  -', JSON.stringify(a));
}
if (unmatched.length) {
    console.log('⚠ 未找到匹配:');
    for (const k of unmatched) console.log('  -', JSON.stringify(k));
}

/**
 * 提取器回归测试（P0 安全网）
 * 运行方式: node test/extract-ast.test.js [--update]
 *
 * 三层防护：
 *   1. 快照回归 —— 合成 fixture 的提取结果逐字节锁定，规则改动导致候选变化立即暴露
 *   2. 纯函数表驱动 —— 文本判定/风险分级/正则工具，把注释里的例子变成断言
 *   3. 历史 bug 回归 —— 最近提交修过的 case（计算成员/查表链/copyGate）防回退
 *
 * 更新快照: node test/extract-ast.test.js --update
 * 更新后务必人工审阅 test/snapshots/extract-sample.snap.json 的 diff。
 */

const fs = require('fs');
const path = require('path');
const {
    extractFromSource,
    isTranslatableText,
    isProseLike,
    isShortWord,
    isSystemPromptText,
    isPathData,
    staticDropReason,
    looksMinifiedIdent,
    classifyRisk,
    inheritChineseByTail,
    longestLiteralRun,
    countRegexHits,
    firstMatchSpan,
    dedupSameSite,
    isRedundantFresh,
    makeSpanCacher,
    explainString,
    computeCoverage,
} = require('../scripts/extract-ast.js');

const UPDATE = process.argv.includes('--update');
const FIXTURE_PATH = path.join(__dirname, 'fixtures', 'extract-sample.js');
const SNAP_PATH = path.join(__dirname, 'snapshots', 'extract-sample.snap.json');

let passed = 0;
let failed = 0;

function assert(condition, testName, detail) {
    if (condition) {
        console.log('  PASS:', testName);
        passed++;
    } else {
        console.error('  FAIL:', testName, detail === undefined ? '' : `— ${detail}`);
        failed++;
    }
}

function eq(actual, expected, testName) {
    assert(actual === expected, testName, actual === expected ? '' : `期望 ${JSON.stringify(expected)}，实际 ${JSON.stringify(actual)}`);
}

// ============================================================
// 1. 快照回归
// ============================================================

console.log('\n=== 1. 快照回归（合成 fixture）===');

const fixtureSrc = fs.readFileSync(FIXTURE_PATH, 'utf8');
const { staticList, dynList, stats } = extractFromSource(fixtureSrc, { quiet: true });

// 快照只记录语义字段；span 是位置信息、会随 fixture 编辑漂移，不纳入
function makeSnapshot() {
    return {
        note: 'extract-ast.js 合成 fixture 快照。由 node test/extract-ast.test.js --update 生成；规则改动导致候选变化会在此暴露。',
        fixture: 'test/fixtures/extract-sample.js',
        stats: {
            elementCalls: stats.elementCalls,
            constantRefs: stats.constantRefs,
            literalNodes: stats.literalNodes,
            unaccountedProse: stats.unaccountedProse,
            leafPromoted: stats.leafPromoted,
            anchorConverted: stats.anchorConverted,
        },
        static: staticList.map((s) => ({ original: s.original, value: s.value, context: s.context })),
        dynamic: dynList.map((d) => ({ regex: d.regex, flags: d.flags || 'g', hits: d.hits, sample: d.sample || null })),
    };
}

const snap = makeSnapshot();
if (UPDATE) {
    fs.mkdirSync(path.dirname(SNAP_PATH), { recursive: true });
    fs.writeFileSync(SNAP_PATH, JSON.stringify(snap, null, 2) + '\n');
    console.log(`  已更新快照: ${path.relative(process.cwd(), SNAP_PATH)}`);
} else if (!fs.existsSync(SNAP_PATH)) {
    assert(false, '快照文件存在', '缺失快照，请用 --update 生成');
} else {
    const stored = JSON.parse(fs.readFileSync(SNAP_PATH, 'utf8'));
    const a = JSON.stringify(stored, null, 2);
    const b = JSON.stringify(snap, null, 2);
    assert(a === b, 'fixture 提取结果与快照一致',
        a === b ? '' : '候选集合发生变化——若为预期改动，审阅 diff 后用 --update 更新');
}

// 结构不变量：快照本身也要健康
if (!UPDATE) {
    assert(snap.stats.unaccountedProse === 0, '全量叶子对账无漏网文案',
        `unaccountedProse=${snap.stats.unaccountedProse}`);
    assert(snap.stats.leafPromoted > 0, '父动态规则失败时叶子被提升（不静默丢失）',
        `leafPromoted=${snap.stats.leafPromoted}`);
}

// ============================================================
// 2. 纯函数表驱动
// ============================================================

console.log('\n=== 2. 纯函数表驱动 ===');

// isTranslatableText：可翻译文案的守门人
const translatableCases = [
    ['Moving on', true, '普通英文短句'],
    ['Are you sure you want to continue?', true, '带标点长句'],
    ['M4 6L8 10L12 6', false, 'SVG path 数据'],
    ['M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18', false, '复杂 SVG path'],
    ['children_iHnHpw', false, 'CSS Module hash 名'],
    ['https://example.com', false, 'URL'],
    ['#fff', false, '颜色值'],
    ['null', false, 'JS 字面量'],
    ['7d', false, '格式化片段'],
    ['meta.diff.header', false, '点分标识符'],
];
for (const [input, expected, name] of translatableCases) {
    eq(isTranslatableText(input), expected, `isTranslatableText: ${name}`);
}

// isProseLike：像人话（首字母大写/典型句式）
const proseCases = [
    ['Save changes', true, '首字母大写短语'],
    ['This project works locally', true, '首字母大写长句'],
    ['<tool_request>do it</tool_request>', false, 'XML 系统提示词'],
    ['[Request interrupted]', false, '协议前缀'],
    ['this project (just you)', false, '小写短语被门挡住（靠 copyGate 绕过）'],
];
for (const [input, expected, name] of proseCases) {
    eq(isProseLike(input), expected, `isProseLike: ${name}`);
}

// 代码位形态
eq(isSystemPromptText('<system>you are...</system>'), true, 'isSystemPromptText: XML 标签');
eq(isSystemPromptText('Save changes'), false, 'isSystemPromptText: 普通文案不误报');
eq(isPathData('M4 6L8 10'), true, 'isPathData: 路径命令');
eq(isPathData('Moving on'), false, 'isPathData: 普通英文不误报');

// staticDropReason：短词/快捷键/连接词丢弃
eq(staticDropReason('⌘K'), 'shortcut', 'staticDropReason: ⌘ 快捷键');
eq(staticDropReason('Ctrl+C'), 'shortcut', 'staticDropReason: Ctrl 快捷键');
eq(staticDropReason('[Image]'), 'marker', 'staticDropReason: 方括号标记');
eq(staticDropReason('of'), 'pure-connective', 'staticDropReason: 纯连接词');
eq(staticDropReason('Save changes'), null, 'staticDropReason: 正常文案不丢');

// isShortWord / looksMinifiedIdent
eq(isShortWord('Read'), true, 'isShortWord: 无空白单 token');
eq(isShortWord('Save changes'), false, 'isShortWord: 多词不是短词');
eq(looksMinifiedIdent('ae'), true, 'looksMinifiedIdent: 压缩变量');
eq(looksMinifiedIdent('label'), false, 'looksMinifiedIdent: 稳定标识符');
eq(looksMinifiedIdent('return'), false, 'looksMinifiedIdent: JS 关键字');

// classifyRisk：语序风险分级（动态串翻译的依据）
const riskTail = classifyRisk([{ type: 'static', text: 'Run ' }, { type: 'ph', expr: 'Identifier' }]);
eq(riskTail && riskTail.risk, 'low', 'classifyRisk: 尾部占位符=low');
const riskMulti = classifyRisk([
    { type: 'ph', expr: 'Identifier' },
    { type: 'static', text: ' for ' },
    { type: 'ph', expr: 'Identifier' },
]);
eq(riskMulti && riskMulti.risk, 'high', 'classifyRisk: 多占位符+介词=high');
eq(classifyRisk([{ type: 'static', text: 'no placeholder' }]), null, 'classifyRisk: 无占位符=null');

// inheritChineseByTail：前缀换代译文继承（结构 = 前缀 verbatim + 尾部引号词）
const inherited = inheritChineseByTail(
    'ae.label+"Save"',
    [{ original: 'OLt.label+"Save"', chinese: 'OLt.label+"保存"' }]
);
eq(inherited, 'ae.label+"保存"', 'inheritChineseByTail: 同尾词继承译文');
eq(inheritChineseByTail('ae.label+"Save"', [{ original: 'x.label+"Cancel"', chinese: 'x.label+"取消"' }]), null,
    'inheritChineseByTail: 尾词不同不继承');

// longestLiteralRun：从模式串里提取最长必需字面量（引号属于字面量的一部分）
eq(longestLiteralRun('"Deleted "\\s*\\+'), '"Deleted "', 'longestLiteralRun: 提取最长字面量');
eq(longestLiteralRun('([\\s\\S]+)'), '', 'longestLiteralRun: 无字面量返回空');

// countRegexHits：编译失败与安全封顶
const bad = countRegexHits('abc', '([', { needSample: false });
eq(bad.compileOk, false, 'countRegexHits: 非法正则标记 compileOk=false');
const good = countRegexHits('Save file, Save changes, Save all', 'Save', { maxHits: 100, needSample: false });
eq(good.hits, 3, 'countRegexHits: 命中数正确');

// ============================================================
// 3. 历史 bug 回归（最近两个提交修过的 case）
// ============================================================

console.log('\n=== 3. 历史 bug 回归 ===');

const values = staticList.map((s) => s.value);
const regexes = dynList.map((d) => d.regex);

// 第三类修复：计算成员 _b[u] —— 静态键 _b.save 应被提取
assert(values.includes('Save session'), '计算成员：静态键 _b.save 精确提取',
    `实际静态候选: ${JSON.stringify(values)}`);
// 动态键 _b[u] 经容器软展开，字典里的 Close window 也应出现
assert(values.includes('Close window'), '计算成员：动态键 _b[u] 整本字典软展开');

// 第三类修复：查表 helper 链 du(AN(x)) —— "Refresh workspace" 不应静默消失
assert(values.includes('Refresh workspace'), '查表链：du(AN(x)) 实参不丢失',
    `实际静态候选: ${JSON.stringify(values)}`);

// copyGate：已解析容器的小写短语即使 prose 门挡住也应入库（this project... 长句首字母大写可过，
// 这里验证容器值整体不因首字母规则被漏）
assert(values.some((v) => v && v.startsWith('This project works')), '容器长句文案被提取');

// 复合结构叶子提升：混合数组正则命中为 0 时，叶子 "Selected " / " items" 提升为静态
assert(values.includes('Selected ') && values.includes(' items'), '混合数组：父规则失败叶子提升',
    `实际静态候选: ${JSON.stringify(values)}`);

// 动态串三类都应生成正则候选
assert(regexes.some((r) => r.includes('in terminal')), '动态串：模板字面量生成正则');
assert(regexes.some((r) => r.includes('files')), '动态串：+ 拼接生成正则');

// 代码位排除：这些协议值/比较值不应作为文案出现在 prop: 显示位
const displayValues = staticList.filter((s) => s.context.startsWith('prop:')).map((s) => s.value);
for (const codeValue of ['install_plugin', 'add_marketplace', 'remote', 'agent', 'mode']) {
    assert(!displayValues.includes(codeValue), `代码位排除：${codeValue} 不进显示位`);
}

// 历史 bug 回归（354）：显示模板插值 ${...} 的三元分支里，以小写连接词开头的多词接续短语
//（", or press Shift+Tab to switch"）曾因 isProseLike 首字母大写门 + 动态正则把 ${...} 整体作 $1
// 原样保留而静默漏译。修复：采纳显示模板后补登三元分支的多词自然短语为独立静态候选。
{
    const sample = 'let U=`. Click to change${x?"":", or press Shift+Tab to switch"}.`;';
    const r = extractFromSource(sample, { quiet: true });
    assert(r.staticList.some((s) => s.value === ', or press Shift+Tab to switch'),
        '模板插值三元分支：小写开头多词接续短语被补登为静态候选');
    assert(!r.staticList.some((s) => s.value === '' || s.value === 'on' || s.value === 'off'),
        '模板插值补登：单 token 代码值/空串不被误收');
}

// ============================================================
// 4. 判定轨迹（--explain）与覆盖率指标
// ============================================================

console.log('\n=== 4. 判定轨迹与覆盖率 ===');

function explain(query) {
    return explainString(fixtureSrc, query, { quiet: true });
}

const exDisplay = explain('Save changes');
eq(exDisplay.verdict, 'translatable', 'explain: 显示位文案 → translatable');
eq(exDisplay.occurrences, 1, 'explain: 出现次数正确');
assert(exDisplay.details[0].reason.includes('prop:title'), 'explain: 给出显示位属性依据',
    exDisplay.details[0].reason);

const exIpc = explain('add_marketplace');
eq(exIpc.verdict, 'code-only', 'explain: IPC 协议值 → code-only');
assert(exIpc.details[0].reason.includes('ipc-field'), 'explain: 跨层识别 IPC 字段依据',
    exIpc.details[0].reason);

const exCmp = explain('install_plugin');
eq(exCmp.verdict, 'code-only', 'explain: 比较值 → code-only');
assert(exCmp.details[0].reason.includes('comparison'), 'explain: 识别比较运算依据',
    exCmp.details[0].reason);

const exSvg = explain('M4 6L8 10L12 6');
eq(exSvg.verdict, 'code-only', 'explain: SVG path → code-only');
assert(exSvg.details[0].reason.includes('svg-path'), 'explain: 识别 SVG path 依据',
    exSvg.details[0].reason);

const exMissing = explain('nonexistent_xyz_123');
eq(exMissing.verdict, 'not-found', 'explain: 不存在的串 → not-found');
eq(exMissing.occurrences, 0, 'explain: 不存在时出现次数为 0');

// 覆盖率：由合并统计推导，公式与边界
const cov = computeCoverage({ kept: 3000, cleared: 5, blind: 50, stamped: 10, missingKept: 3, total: 3703 });
eq(cov.detected, 3005, 'coverage: 识别数 = kept + cleared');
eq(cov.blind, 50, 'coverage: 盲区豁免数透传');
eq(cov.newlyExpired, 10, 'coverage: 本轮新过期数透传');
assert(Math.abs(cov.recallRate - 3005 / 3055) < 1e-9, 'coverage: 召回率公式正确（不含过期）',
    `实际 ${cov.recallRate}`);
eq(computeCoverage(null), null, 'coverage: 无合并统计返回 null');
const covFull = computeCoverage({ kept: 10, cleared: 0, blind: 0, stamped: 0, missingKept: 0, total: 10 });
eq(covFull.recallRate, 1, 'coverage: 全识别时召回率 100%');

// ============================================================
// 5. 同站点去重（锚点命中位置重叠 → 只留最优形态）
// ============================================================

console.log('\n=== 5. 同站点去重 ===');
{
    const ddSrc = 'A?(m?"below":"above"):z;ariaLabel:q.folded?"Expand";r.folded?"Expand" x';
    const mk = (original, extra) => ({ original, chinese: '', ...extra });
    const entries = [
        mk('m?"below":"above"', { chinese: 'm?"下方":"上方"' }), // 整译容器（E1）
        mk('m?"below"'),                                          // ⊂ E1 → 规则1 删除
        mk('?"below"', { skip: 1, remark: '测试' }),              // skip 人工决定，不删
        mk('ariaLabel:q.folded?"Expand"'),                        // 双未译同尾词长形态（E2）
        mk('q.folded?"Expand"'),                                  // 短形态 → 规则2 留短删 E2
        mk('r.folded?"Expand"'),                                  // 独立站点，不嵌套 → 保留
        mk('"Expand"'),                                           // 多命中 → 永不删
        mk('zzz-not-in-src'),                                     // 无命中 → 交给过期生命周期
    ];
    const r = dedupSameSite(entries, ddSrc);
    eq(r.removed.length, 2, 'dedup: 移除数 = 2');
    assert(r.removed.some((x) => x.original === 'm?"below"'), 'dedup: 规则1 删被整译容器覆盖的短形态');
    assert(r.removed.some((x) => x.original === 'ariaLabel:q.folded?"Expand"'), 'dedup: 规则2 双未译同尾词留短');
    eq(r.list.length, 6, 'dedup: 保留数 = 6');
    assert(r.list.some((e) => e.original === '?"below"' && e.skip), 'dedup: skip 条目不被删除');
    assert(r.list.some((e) => e.original === '"Expand"'), 'dedup: 多命中条目不被删除');
    assert(r.list.some((e) => e.original === 'zzz-not-in-src'), 'dedup: 无命中条目不被删除');
    assert(r.list.some((e) => e.original === 'r.folded?"Expand"'), 'dedup: 非嵌套同尾词条目保留');
    assert(r.list.some((e) => e.original === 'q.folded?"Expand"'), 'dedup: 同尾词短形态保留');

    // firstMatchSpan：静态单/多/无命中 + 正则定位
    const sp1 = firstMatchSpan(ddSrc, { original: 'r.folded?"Expand"' });
    assert(sp1 && !sp1.multi && ddSrc.slice(sp1.start, sp1.end) === 'r.folded?"Expand"',
        'firstMatchSpan: 静态单命中', JSON.stringify(sp1));
    const sp2 = firstMatchSpan(ddSrc, { original: '"Expand"' });
    assert(sp2 && sp2.multi, 'firstMatchSpan: 静态多命中标记');
    eq(firstMatchSpan(ddSrc, { original: 'nope' }), null, 'firstMatchSpan: 无命中返回 null');
    const sp3 = firstMatchSpan(ddSrc, { original: 'q\\.(folded)\\?"Expand"', regex: true });
    assert(sp3 && ddSrc.slice(sp3.start, sp3.end) === 'q.folded?"Expand"',
        'firstMatchSpan: 正则首命中定位', JSON.stringify(sp3));

    // 追加拦截：去重删掉的候选每轮被扫描重新提议，必须在追加前拦住（防抖动）
    const irSrc = 'A?(m?"below":"above"):z;ariaLabel:q.folded?"Expand"';
    const irList = [
        { original: 'm?"below":"above"', chinese: 'm?"下方":"上方"' },   // 整译容器
        { original: 'q.folded?"Expand"' },                               // 更短的同尾词占位（未译）
    ];
    const spanOf = makeSpanCacher(irSrc);
    assert(isRedundantFresh({ original: 'm?"below"' }, irList, spanOf, irSrc),
        'isRedundantFresh: 规则1 整译容器覆盖 → 拦截');
    assert(isRedundantFresh({ original: 'ariaLabel:q.folded?"Expand"' }, irList, spanOf, irSrc),
        'isRedundantFresh: 规则2 已有更短同尾词 → 拦截');
    assert(!isRedundantFresh({ original: 'q.folded?"ExpandX"' }, irList, spanOf, irSrc) &&
        !isRedundantFresh({ original: 'zzz-missing' }, irList, spanOf, irSrc),
        'isRedundantFresh: 无重叠/无命中 → 放行');
    assert(!isRedundantFresh({ original: 'm?"below"', }, [{ original: 'm?"below":"above"' }], makeSpanCacher(irSrc), irSrc),
        'isRedundantFresh: 容器未译不拦截');

    // 捕获组回插区不算覆盖：语音重连正则的 $1 会把 mic 字面量原样带回（英文保留）
    const micSrc = 'x`Voice call reconnecting${e.muted?", microphone muted":""}`y';
    const micE = { original: '`Voice call reconnecting(\\$\\{(?:[^{}]|\\{[^{}]*\\})*\\})`', chinese: '`语音通话重连中$1`', regex: true };
    const micF = { original: '", microphone muted":""', chinese: '"，麦克风已静音":""' };
    const rMic = dedupSameSite([micE, micF], micSrc);
    eq(rMic.removed.length, 0, 'dedup: 捕获组回插区的字面量不被正则容器误删');
    assert(isRedundantFresh(micF, [micE], makeSpanCacher(micSrc), micSrc) === false,
        'isRedundantFresh: 同上（回插区不拦截）');

    // 译文重发原文不算覆盖：两阶段设计里正则重发英文交给后置静态翻译（状态页 B1n 规则案例）
    const b1nSrc = 'B1n={cwd:"Working folder","Session kind":"Session type"};function W1n(e){return e===void 0?"":B1n[e]??e}';
    const b1nE = {
        original: '([A-Za-z_$][\\w$]*)=\\{cwd:"Working folder","Session kind":"Session type"\\};function ([A-Za-z_$][\\w$]*)\\(([A-Za-z_$][\\w$]*)\\)\\{return \\3===void 0\\?"":\\1\\[\\3\\]\\?\\?\\3\\}',
        // 两阶段设计的典型译文：地图值重发英文（交给后置静态翻译），字典部分含中文
        chinese: '$1={cwd:"Working folder","Session kind":"Session type"};function $2($3){return $3===void 0?"":({"版本":"版本"}[$3]??$3)}',
        regex: true,
    };
    const b1nF = { original: '"Session type"', chinese: '"会话类型"' };
    const rB1n = dedupSameSite([b1nE, b1nF], b1nSrc);
    eq(rB1n.removed.length, 0, 'dedup: 译文重发原文的容器不吞静态条目（B1n 案例）');
    assert(isRedundantFresh(b1nF, [b1nE], makeSpanCacher(b1nSrc), b1nSrc) === false,
        'isRedundantFresh: 同上（译文含原文不拦截）');
}

// ============================================================
// 6. 混合位强制锚定（显示位+代码位同值 → 裸静态必须锚到显示位）
// ============================================================

console.log('\n=== 6. 混合位强制锚定 ===');
{
    // 同一字符串：一处比较位（=== 右值，翻了会破坏判断）+ 一处显示位
    const mixedSrc =
        'function a(o){return o==="No files found"?1:0;}' +
        'function b(n){return d("div",{children:n===0?"No files found":"x"});}';
    const mixed = extractFromSource(mixedSrc, { quiet: true });
    const bare = mixed.staticList.filter((s) => s.original === '"No files found"');
    eq(bare.length, 0, '混合位: 裸静态不入库（比较位受保护）');
    // 改锚后的形态可能被「锚点正则化」转为正则（前缀含压缩变量）——动态条目字段是 regex
    const anchored = [...mixed.staticList, ...mixed.dynList]
        .find((s) => (s.original || s.regex || '').includes('No files found'));
    assert(anchored && (anchored.original || anchored.regex) !== '"No files found"',
        '混合位: 改锚到显示位现场（或转为显示位正则）',
        anchored ? (anchored.original || anchored.regex) : '未找到条目');
    assert(anchored && (anchored.original || anchored.regex).includes('===0'),
        '混合位: 锚点含显示位上下文（n===0 前缀）',
        anchored ? (anchored.original || anchored.regex) : '');
    eq(mixed.stats.mixedAnchored, 1, '混合位: 统计 mixedAnchored = 1');

    // 纯显示位（无代码位出现点）维持裸静态
    const cleanSrc = 'function b(n){return d("div",{children:"Only display here"});}';
    const clean = extractFromSource(cleanSrc, { quiet: true });
    assert(clean.staticList.some((s) => s.original === '"Only display here"'),
        '纯显示位: 裸静态保留不受影响');
    eq(clean.stats.mixedAnchored, 0, '纯显示位: 无混合位改锚');
}

// ============================================================
// 7. 同源分组标题短词裸词准入（同位并列 + 相等配对两条信号）
// ============================================================

console.log('\n=== 7. 同源分组标题裸词 ===');
{
    // Model 型：分组标题数组 + registerAction section 槽 + section-key 相等比较 + 显示位
    // 全部出现点同源 → 裸词全量替换（UI 与分组键同步，不失配）
    const sameSrc =
        'var A=["Context","Model","Customize","Settings"];' +
        'function registerAction(e,t,n){if(t==="Context")return 1;if(t==="Settings")return 2;if(t==="Model")return 3;}' +
        'registerAction(c1,"Model",()=>{});registerAction(c2,"Model",()=>{});registerAction(c3,"Model",()=>{});' +
        'registerAction(c4,"Context",()=>{});registerAction(c5,"Settings",()=>{});' +
        'function show(e){return d("div",{children:e??"Model"});}';
    const same = extractFromSource(sameSrc, { quiet: true });
    assert(same.staticList.some((s) => s.original === '"Model"'),
        '同源裸词: 分组标题全部出现点同源 → 收敛为裸词 "Model"');

    // 异源反例：工具名 "Read" 既在显示位又作代码常量/比较，但非分组标题
    // → 不得裸词放行，保持锚定，杜绝误伤代码位
    const foreignSrc =
        'var TOOL="Read";function run(x){return x==="Read"?1:0;}' +
        'function show(){return d("div",{children:"Read"});}';
    const foreign = extractFromSource(foreignSrc, { quiet: true });
    assert(!foreign.staticList.some((s) => s.original === '"Read"'),
        '同源裸词: 异源同形 "Read" 不收敛为裸词（代码位受保护）');
    assert(foreign.staticList.some((s) => s.original === 'children:"Read"'),
        '同源裸词: 异源同形 "Read" 保持上下文锚定');
}

// ============================================================

console.log(`\n结果: ${passed} 通过 / ${failed} 失败`);
if (failed > 0) process.exit(1);

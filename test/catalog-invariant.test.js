/**
 * 发布目录不变量测试
 * 运行方式: node test/catalog-invariant.test.js
 *
 * 保证 built-in.json 母版是一份“可直接发布”的目录：
 *   1. 每条要么有非空译文，要么标 skip=1 且带 remark（跳过原因）
 *   2. skip 条目不带译文；原文不重复
 *   3. 过期时间戳成对：有 expireAt 必有 removeAt，且 removeAt >= expireAt
 *   4. counts.total 与条目数一致
 *   5. decisions.json 结构合法（action / logic / reason）
 */

const fs = require('fs');
const path = require('path');
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'translations', 'built-in.json'), 'utf8'));
const decisionsFile = require('../translations/decisions.json');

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

const translations = catalog.translations || [];

console.log('目录不变量检查（built-in.json 母版）:');

// 1. 非 skip 必须有译文；skip 必须带 remark
const emptyNotSkipped = translations.filter((r) => !r.chinese && !(r.skip === 1 && r.remark));
assert(emptyNotSkipped.length === 0,
    '每条要么有译文，要么 skip=1 且带 remark',
    `违规 ${emptyNotSkipped.length} 条: ${emptyNotSkipped.slice(0, 5).map((r) => r.original).join(' / ')}`);

// 2. skip 条目不带译文
const skipWithChinese = translations.filter((r) => r.skip === 1 && r.chinese);
assert(skipWithChinese.length === 0, 'skip 条目不带译文',
    skipWithChinese.slice(0, 5).map((r) => r.original).join(' / '));

const missingOriginal = translations.filter((r) => !r.original);
assert(missingOriginal.length === 0, '每条规则都有 original');

const seen = new Set();
const duplicates = [];
for (const r of translations) {
    if (seen.has(r.original)) duplicates.push(r.original);
    else seen.add(r.original);
}
assert(duplicates.length === 0, '原文不重复', `重复 ${duplicates.length} 条: ${duplicates.slice(0, 5).join(' / ')}`);

// 3. 过期时间戳成对且顺序合法
const badStamp = translations.filter((r) =>
    (r.expireAt !== undefined) !== (r.removeAt !== undefined) ||
    (r.expireAt && r.removeAt && r.removeAt < r.expireAt));
assert(badStamp.length === 0, 'expireAt/removeAt 成对且 removeAt >= expireAt',
    badStamp.slice(0, 5).map((r) => `${r.original}:${r.expireAt}->${r.removeAt}`).join(' / '));

// 4. counts 一致
assert(catalog.counts && catalog.counts.total === translations.length,
    'counts.total 与条目数一致',
    `counts=${catalog.counts && catalog.counts.total} actual=${translations.length}`);

// 5. decisions 结构
const decisions = (decisionsFile && decisionsFile.decisions) || {};
const entries = Object.entries(decisions);
const badAction = entries.filter(([, v]) => !v || !['translate', 'ignore'].includes(v.action));
assert(badAction.length === 0, 'decisions.action 合法', badAction.slice(0, 5).map(([k]) => k).join(' / '));

const missingReason = entries.filter(([, v]) => v && v.action === 'ignore' && !v.reason);
assert(missingReason.length === 0, 'ignore 决策带 reason', missingReason.slice(0, 5).map(([k]) => k).join(' / '));

const badDecisionLogic = entries.filter(([, v]) => v && v.logic && !['internal', 'boundary', 'protocol'].includes(v.logic));
assert(badDecisionLogic.length === 0, 'decisions.logic 合法', badDecisionLogic.slice(0, 5).map(([k]) => k).join(' / '));

const badChinese = entries.filter(([, v]) => v && v.chinese !== undefined && typeof v.chinese !== 'string');
assert(badChinese.length === 0, 'decisions.chinese 为字符串', badChinese.slice(0, 5).map(([k]) => k).join(' / '));

console.log(`\n结果: ${passed} 通过 / ${failed} 失败`);
console.log(`母版条目: ${translations.length} 条（译文 ${translations.filter((r) => r.chinese).length} / skip ${translations.filter((r) => r.skip === 1).length} / 过期标 ${translations.filter((r) => r.expireAt).length}）；决策: ${entries.length} 条`);
if (failed > 0) process.exit(1);

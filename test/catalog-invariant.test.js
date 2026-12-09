/**
 * 发布目录不变量测试
 * 运行方式: node test/catalog-invariant.test.js
 *
 * 保证 built-in.js 永远是一份“可直接发布”的目录：
 *   1. 每条规则都有非空译文（待定项只能存在于 scripts/out/pending.json）
 *   2. 原文不重复
 *   3. decisions.json 结构合法（action / logic / reason）
 */

const path = require('path');
const catalog = require('../translations/built-in.js');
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

console.log('目录不变量检查:');

const empty = translations.filter((r) => !r.chinese);
assert(empty.length === 0, '每条规则都有非空译文', `空译文 ${empty.length} 条: ${empty.slice(0, 5).map((r) => r.original).join(' / ')}`);

const missingOriginal = translations.filter((r) => !r.original);
assert(missingOriginal.length === 0, '每条规则都有 original');

const seen = new Set();
const duplicates = [];
for (const r of translations) {
    if (seen.has(r.original)) duplicates.push(r.original);
    else seen.add(r.original);
}
assert(duplicates.length === 0, '原文不重复', `重复 ${duplicates.length} 条: ${duplicates.slice(0, 5).join(' / ')}`);

const badLogic = translations.filter((r) => r.logicUse && !['internal', 'boundary', 'protocol'].includes(r.logicUse));
assert(badLogic.length === 0, 'logicUse 取值合法', badLogic.slice(0, 5).map((r) => `${r.original}:${r.logicUse}`).join(' / '));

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
console.log(`目录规则: ${translations.length} 条；决策: ${entries.length} 条`);
if (failed > 0) process.exit(1);

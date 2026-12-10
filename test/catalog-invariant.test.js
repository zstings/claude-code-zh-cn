/**
 * 发布目录不变量测试
 * 运行方式: node test/catalog-invariant.test.js
 *
 * 保证 built-in.json 母版是一份“可直接发布”的目录：
 *   1. 每条要么有非空译文，要么标 skip=1 且带 remark（跳过原因）
 *   2. skip 条目不带译文；原文不重复
 *   3. 过期时间戳成对：有 expireAt 必有 removeAt，且 removeAt >= expireAt
 *   4. counts.total 与条目数一致
 */

const fs = require('fs');
const path = require('path');
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'translations', 'built-in.json'), 'utf8'));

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

// regex 译文无二次包裹（引号重复开头 = 手工包裹错误，会产生语法错误）
const badRegexWrap = translations.filter((r) => r.regex && r.chinese &&
    (r.chinese.startsWith('""') || r.chinese.startsWith("''") || r.chinese.startsWith('``')));
assert(badRegexWrap.length === 0, 'regex 译文无二次包裹',
    badRegexWrap.slice(0, 3).map((r) => r.original.slice(0, 60)).join(' / '));

// —— 配置母版 pkg.json ——
console.log('配置母版不变量检查（pkg.json）:');
const pkgPath = path.join(__dirname, '..', 'translations', 'pkg.json');
const pkgMaster = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
const pEntries = pkgMaster.translations || [];

const pEmpty = pEntries.filter((r) => !r.chinese && !(r.skip === 1 && r.remark));
assert(pEmpty.length === 0, 'pkg 每条要么有译文，要么 skip=1 且带 remark',
    `违规 ${pEmpty.length} 条: ${pEmpty.slice(0, 5).map((r) => r.original).join(' / ')}`);

const pSkipWithZh = pEntries.filter((r) => r.skip === 1 && r.chinese);
assert(pSkipWithZh.length === 0, 'pkg skip 条目不带译文');

const pSeen = new Set();
const pDup = [];
for (const r of pEntries) {
    const id = [r.field, r.key || '', r.index === undefined ? '' : r.index, r.original].join(' ');
    if (pSeen.has(id)) pDup.push(id);
    else pSeen.add(id);
}
assert(pDup.length === 0, 'pkg 条目标识（field+key+index+original）不重复', pDup.slice(0, 3).join(' / '));

const pBadStamp = pEntries.filter((r) =>
    (r.expireAt !== undefined) !== (r.removeAt !== undefined) ||
    (r.expireAt && r.removeAt && r.removeAt < r.expireAt));
assert(pBadStamp.length === 0, 'pkg expireAt/removeAt 成对且 removeAt >= expireAt');

assert(pkgMaster.counts && pkgMaster.counts.total === pEntries.length, 'pkg counts.total 一致',
    `counts=${pkgMaster.counts && pkgMaster.counts.total} actual=${pEntries.length}`);

assert(pEntries.every((r) => !r.regex), 'pkg 无正则条目');

console.log(`\n结果: ${passed} 通过 / ${failed} 失败`);
console.log(`母版条目: ${translations.length} 条（译文 ${translations.filter((r) => r.chinese).length} / skip ${translations.filter((r) => r.skip === 1).length} / 过期标 ${translations.filter((r) => r.expireAt).length}）；配置母版: ${pEntries.length} 条`);
if (failed > 0) process.exit(1);

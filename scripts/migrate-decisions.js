#!/usr/bin/env node
/**
 * 一次性迁移：把散落在多处的人工决策合并到 translations/decisions.json
 *
 * 合并来源：
 *   - translations/neutral-review.json   { "reviewed": { "<key>": "ui" | "ignore" } }
 *   - built-in.js 的 scanIgnore          （历史残留，当前为 0 条）
 *   - translations/logic-review.json     （可选，若已存在）
 *
 * 迁移是幂等、可重复执行的：已有 decisions.json 中的条目不会被覆盖。
 * 不删除任何原文件。
 *
 * 用法：
 *   node scripts/migrate-decisions.js
 *   node scripts/migrate-decisions.js --dry-run
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DECISIONS_PATH = path.join(ROOT, 'translations', 'decisions.json');
const NEUTRAL_PATH = path.join(ROOT, 'translations', 'neutral-review.json');
const LOGIC_PATH = path.join(ROOT, 'translations', 'logic-review.json');
const CATALOG_PATH = path.join(ROOT, 'translations', 'built-in.js');

const dryRun = process.argv.includes('--dry-run');

function todayStr() {
    return new Date().toISOString().slice(0, 10);
}

function readJson(p) {
    try {
        return JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch (e) {
        return null;
    }
}

function main() {
    const existing = readJson(DECISIONS_PATH);
    const decisions = { ...(existing && existing.decisions) };

    const added = { translate: 0, ignore: 0, skipped: 0 };

    const put = (key, entry) => {
        if (!key || decisions[key]) {
            if (key && decisions[key]) added.skipped++;
            return;
        }
        decisions[key] = entry;
        if (entry.action === 'translate') added.translate++;
        else added.ignore++;
    };

    // 1. 中性分诊（现役 805 条）
    const neutral = readJson(NEUTRAL_PATH);
    if (neutral && neutral.reviewed) {
        for (const [key, verdict] of Object.entries(neutral.reviewed)) {
            if (verdict === 'ui') put(key, { action: 'translate', source: 'neutral-review' });
            else if (verdict === 'ignore') put(key, { action: 'ignore', reason: 'neutral-review' });
        }
    }

    // 2. 历史 scanIgnore（目录内数组）
    let catalog = null;
    delete require.cache[resolve(CATALOG_PATH)];
    try {
        catalog = require(CATALOG_PATH);
    } catch (e) {
        catalog = null;
    }
    function resolve(p) {
        return require('path').resolve(p);
    }
    if (catalog && Array.isArray(catalog.scanIgnore)) {
        for (const key of catalog.scanIgnore) {
            put(key, { action: 'ignore', reason: 'scan-ignore' });
        }
    }

    // 3. 逻辑分诊（可选文件，格式与 neutral-review 一致）
    const logic = readJson(LOGIC_PATH);
    if (logic && logic.reviewed) {
        for (const [key, verdict] of Object.entries(logic.reviewed)) {
            if (typeof verdict === 'string') {
                put(key, verdict === 'translate' || verdict === 'ui'
                    ? { action: 'translate', source: 'logic-review' }
                    : { action: 'ignore', reason: `logic-${verdict}` });
            } else if (verdict && typeof verdict === 'object') {
                put(key, { ...verdict, source: verdict.source || 'logic-review' });
            }
        }
    }

    const total = Object.keys(decisions).length;
    console.log('\n========== decisions.json 迁移 ==========');
    console.log(`已有条目: ${existing ? Object.keys(existing.decisions || {}).length : 0}`);
    console.log(`本次新增: translate ${added.translate} / ignore ${added.ignore} / 已存在跳过 ${added.skipped}`);
    console.log(`合并后总计: ${total} 条`);
    console.log(`来源文件保留不动: neutral-review.json${fs.existsSync(LOGIC_PATH) ? ' / logic-review.json' : ''}`);

    if (dryRun) {
        console.log('\n--dry-run：未写入');
        return;
    }

    fs.writeFileSync(DECISIONS_PATH, JSON.stringify({
        version: 1,
        updatedAt: todayStr(),
        note: '唯一的人工决策来源。action=translate|ignore；logic=internal|boundary|protocol。action=translate 且已有译文才会进入 built-in.js。',
        decisions,
    }, null, 2) + '\n');
    console.log(`\n已写入: ${path.relative(ROOT, DECISIONS_PATH)}`);
}

main();

#!/usr/bin/env node
/**
 * 翻译灌入工具：把 {original: chinese} 映射填进 translations/built-in.js 的空 chinese 草稿。
 *
 * 设计约束：
 *   - 只填 chinese 为空的条目；已有人工翻译的条目绝不覆盖（安全幂等）
 *   - 按行解析（每条规则是独立 JSON 行），注释行原样保留
 *   - original 全串精确匹配（含引号与转义），不会误伤相似条目
 *
 * 用法：node scripts/apply-translations.js <mappings.json>
 *       mappings.json 形如 { "\"Sign in\"": "\"登录\"" }
 */

const fs = require('fs');
const path = require('path');

const [mappingsPath] = process.argv.slice(2);
if (!mappingsPath) {
    console.error('用法: node scripts/apply-translations.js <mappings.json>');
    process.exit(1);
}

const catalogPath = path.join(__dirname, '..', 'translations', 'built-in.js');
const mappings = JSON.parse(fs.readFileSync(mappingsPath, 'utf8'));

const lines = fs.readFileSync(catalogPath, 'utf8').split('\n');
const applied = [];
const skippedFilled = [];
const notFound = [];
const pending = new Map(Object.entries(mappings));

for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim().startsWith('{"original"')) continue;
    let rule;
    try {
        rule = JSON.parse(line.trim().replace(/,$/, '')); // 去掉行尾逗号
    } catch (e) {
        continue;
    }
    if (!pending.has(rule.original)) continue;
    const chinese = pending.get(rule.original);
    pending.delete(rule.original);

    if (rule.chinese && rule.chinese !== '') {
        skippedFilled.push(rule.original);
        continue;
    }
    rule.chinese = chinese;
    // 填完译文的条目不再是草稿，去掉草稿专用元数据（注释会在下次提取时按数据重绘）
    delete rule.context;
    delete rule.hits;
    lines[i] = '        ' + JSON.stringify(rule) + ',';
    applied.push(rule.original);
}

fs.writeFileSync(catalogPath, lines.join('\n'));

for (const [orig] of pending) notFound.push(orig);

console.log(`灌入完成: 成功 ${applied.length} / 跳过(已有译文) ${skippedFilled.length} / 未匹配 ${notFound.length}`);
if (notFound.length > 0) {
    console.log('未匹配条目（original 与目录不一致，需人工核对）:');
    for (const o of notFound.slice(0, 10)) console.log('  -', JSON.stringify(o.slice(0, 80)));
    if (notFound.length > 10) console.log(`  … 共 ${notFound.length} 条`);
}

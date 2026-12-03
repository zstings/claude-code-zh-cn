#!/usr/bin/env node
/**
 * 静态草稿译文灌入：按"解码后的值"匹配（免去原文转义困扰）。
 * 用法：node scripts/fill-static.js <translations.json>
 *       translations.json 形如 { "Sign in": "登录", "Copy": "复制" }
 * 规则：只填 chinese 为空的草稿；一个值可命中多条相同文案；已翻译的绝不覆盖。
 */
const fs = require('fs');
const path = require('path');

const [mappingsPath] = process.argv.slice(2);
if (!mappingsPath) {
    console.error('用法: node scripts/fill-static.js <translations.json>');
    process.exit(1);
}

const catalogPath = path.join(__dirname, '..', 'translations', 'built-in.js');
const mappings = JSON.parse(fs.readFileSync(mappingsPath, 'utf8'));

const stripQuotes = (s) =>
    s.length >= 2 && (['"', "'", '`'].includes(s[0]) && s[0] === s[s.length - 1])
        ? s.slice(1, -1)
        : s;

const lines = fs.readFileSync(catalogPath, 'utf8').split('\n');
const pending = new Map(Object.entries(mappings));
const unmatched = new Set(pending.keys());
let applied = 0;

for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t.startsWith('{"original"')) continue;
    let rule;
    try {
        rule = JSON.parse(t.replace(/,$/, ''));
    } catch (e) {
        continue;
    }
    if (rule.chinese || rule.regex) continue;
    const value = stripQuotes(rule.original);
    if (!pending.has(value)) continue;
    const chinese = pending.get(value);
    pending.delete(value);
    unmatched.delete(value);
    rule.chinese = chinese;
    // 原文带引号（字符串字面量）→ 译文也必须带引号，否则替换会删掉源码引号导致语法错误
    if (rule.original !== value) rule.chinese = JSON.stringify(chinese);
    delete rule.context; delete rule.hits; delete rule.risk; delete rule.riskReason;
    lines[i] = '        ' + JSON.stringify(rule) + ',';
    applied++;
}

fs.writeFileSync(catalogPath, lines.join('\n'));
console.log(`静态译文灌入: ${applied} 条（映射总数 ${Object.keys(mappings).length}）`);
if (unmatched.size > 0) {
    console.log('未匹配到草稿的值（可能已翻译或原文不一致）:');
    for (const v of [...unmatched].slice(0, 20)) console.log('  -', JSON.stringify(v.slice(0, 70)));
    if (unmatched.size > 20) console.log(`  … 共 ${unmatched.size} 条`);
}

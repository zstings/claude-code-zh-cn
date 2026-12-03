#!/usr/bin/env node
/** 追加规则：把 {value: chinese} 映射作为新规则加入 translations（原文按带引号字面量处理） */
const fs = require('fs');
const path = require('path');

const [mappingsPath] = process.argv.slice(2);
if (!mappingsPath) {
    console.error('用法: node scripts/add-rules.js <mappings.json>');
    process.exit(1);
}

const catalogPath = path.join(__dirname, '..', 'translations', 'built-in.js');
const mappings = JSON.parse(fs.readFileSync(mappingsPath, 'utf8'));
const cat = require(catalogPath);
delete require.cache[require.resolve(catalogPath)];

const existing = new Set(cat.translations.map((r) => r.original));
const inIgnore = new Set(cat.scanIgnore || []);

const lines = fs.readFileSync(catalogPath, 'utf8').split('\n');
const closeIdx = lines.lastIndexOf('    ],');
if (closeIdx < 0) {
    console.error('✗ 未找到 translations 数组闭合');
    process.exit(1);
}

const added = [];
const skippedRule = [];
const skippedIgnore = [];
const newRules = [];
for (const [value, zh] of Object.entries(mappings)) {
    const quoted = '"' + value + '"';
    if (existing.has(quoted) || existing.has(value)) { skippedRule.push(value); continue; }
    if (inIgnore.has(value)) { skippedIgnore.push(value); continue; }
    newRules.push({ original: quoted, chinese: '"' + zh + '"' });
    added.push(value);
}

lines.splice(closeIdx, 0, ...newRules.map((r) => '        ' + JSON.stringify(r) + ','));
fs.writeFileSync(catalogPath, lines.join('\n'));
console.log(`追加规则: ${added.length} / ${Object.keys(mappings).length}`);
if (skippedRule.length) console.log(`已有规则跳过: ${skippedRule.length} 条`);
if (skippedIgnore.length) console.log(`⚠ 在 scanIgnore 中（需先移出）: ${skippedIgnore.length} 条:`, skippedIgnore.slice(0, 8).map((s) => JSON.stringify(s)).join(' '));

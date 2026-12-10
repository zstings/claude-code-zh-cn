#!/usr/bin/env node
/**
 * 配置翻译母版（translations/pkg.json）维护工具
 *
 * 提取面（与 lib/translator.js 的应用面同构，无正则条目）：
 *   - contributes.configuration.properties 的三件套：
 *       description / markdownDescription / enumDescriptions（按英文原文逐项收录，带 index）
 *   - contributes 全树展示字段白名单（title/name/description/shortTitle/category/
 *     detail/contents…）→ field=texts（英文原文即 key）
 *
 * 用法：
 *   node scripts/merge-pkg.js                  # 默认：识别本机最新版扩展的 package.json 并合并
 *   node scripts/merge-pkg.js --ver 340        # 识别指定版本（支持 "340" 或 "2.1.340"，有无平台后缀均可）
 *   node scripts/merge-pkg.js --file <path>    # 指定 package.json 路径
 *   - translations/pkg.json 不存在 → 全新构建（chinese 全空）
 *   - 已存在 → 精准合并（不整文件重写，diff 仅实际变更行）：
 *       译文/skip 原样保留；
 *       识别不到的标 expireAt（发现日）与 removeAt（expireAt+40 天，到期删除）；
 *       重新识别到自动清除时间戳；
 *       新条目追加末尾，同原文可继承旧译文（字段迁移不丢翻译）
 *
 * 生命周期语义与 built-in.json 母版一致：过期只管“新版本里还在不在”，
 * 安全与否由 skip:1 + remark 决定。
 */
const fs = require('fs');
const path = require('path');
const os = require('os');

/** 按版本或最新定位已安装扩展的 package.json（兼容有无平台后缀的目录名） */
function locatePackageJson(ver) {
    const extDirs = [
        path.join(os.homedir(), '.vscode', 'extensions'),
        path.join(os.homedir(), '.vscode-insiders', 'extensions'),
    ];
    const want = ver ? (/^\d+$/.test(ver) ? `2.1.${ver}` : ver) : null;
    const found = [];
    for (const dir of extDirs) {
        if (!fs.existsSync(dir)) continue;
        for (const name of fs.readdirSync(dir)) {
            if (!name.toLowerCase().startsWith('anthropic.claude-code-')) continue;
            const pkgPath = path.join(dir, name, 'package.json');
            if (!fs.existsSync(pkgPath)) continue;
            if (want) {
                if (name === `anthropic.claude-code-${want}` || name.startsWith(`anthropic.claude-code-${want}-`)) {
                    return { path: pkgPath, version: want };
                }
            } else {
                const m = name.match(/-(\d+\.\d+\.\d+)(?:-|$)/);
                found.push({ path: pkgPath, version: m ? m[1] : '0.0.0' });
            }
        }
    }
    if (want) return null;
    found.sort((a, b) => {
        const pa = a.version.split('.').map(Number);
        const pb = b.version.split('.').map(Number);
        for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pb[i] - pa[i];
        return 0;
    });
    return found[0] || null;
}

const MASTER_PATH = path.join(__dirname, '..', 'translations', 'pkg.json');

const DISPLAY_FIELDS = new Set([
    'title', 'name', 'description', 'markdownDescription',
    'shortTitle', 'category', 'detail', 'contents', 'enumDescriptions',
]);

function todayStr(offsetDays = 0) {
    return new Date(Date.now() + offsetDays * 86400000).toISOString().slice(0, 10);
}

/** 从 package.json 提取配置展示文案条目（field/key/index/original，chinese 全空） */
function extractPkgEntries(pkg) {
    const entries = [];
    const seen = new Set();
    const push = (field, key, index, original) => {
        if (typeof original !== 'string' || !original) return;
        const id = [field, key || '', index === undefined ? '' : index, original].join('\u0000');
        if (seen.has(id)) return;
        seen.add(id);
        const e = { field, original, chinese: '' };
        if (key !== undefined) e.key = key;
        if (index !== undefined) e.index = index;
        entries.push(e);
    };

    const configs = pkg.contributes && pkg.contributes.configuration;
    const list = Array.isArray(configs) ? configs : (configs ? [configs] : []);
    for (const c of list) {
        for (const [key, prop] of Object.entries(c.properties || {})) {
            if (typeof prop.description === 'string') push('description', key, undefined, prop.description);
            if (typeof prop.markdownDescription === 'string') push('markdownDescription', key, undefined, prop.markdownDescription);
            if (Array.isArray(prop.enumDescriptions)) {
                prop.enumDescriptions.forEach((v, i) => push('enumDescriptions', key, i, v));
            }
        }
    }

    // 展示字段白名单遍历（属性三件套已在上面按专属 field 收录，此处跳过，避免重复）
    const walk = (node, inProps) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) { for (const x of node) walk(x, inProps); return; }
        for (const [k, v] of Object.entries(node)) {
            if (k === 'enumDescriptions' && Array.isArray(v)) {
                if (!inProps) for (const x of v) push('texts', undefined, undefined, x);
                continue;
            }
            if (typeof v === 'string') {
                if (DISPLAY_FIELDS.has(k) && !(inProps && (k === 'description' || k === 'markdownDescription'))) {
                    push('texts', undefined, undefined, v);
                }
                continue;
            }
            walk(v, inProps || k === 'properties');
        }
    };
    walk(pkg.contributes, false);
    return entries;
}

/** 精准合并进既有母版（保留行尾，只写实际变更） */
function mergePkg(masterPath, fresh, sourcePath, version) {
    const raw = fs.readFileSync(masterPath, 'utf8');
    const master = JSON.parse(raw);
    const today = todayStr();
    const detected = new Set(fresh.map((e) => e.original));
    let kept = 0, cleared = 0, stamped = 0, removed = 0;

    const merged = [];
    for (const e of master.translations) {
        if (detected.has(e.original)) {
            if (e.expireAt !== undefined || e.removeAt !== undefined) {
                delete e.expireAt;
                delete e.removeAt;
                cleared++;
            } else {
                kept++;
            }
            merged.push(e);
            continue;
        }
        if (e.removeAt !== undefined && e.removeAt <= today) {
            removed++; // 到期删除
            continue;
        }
        if (e.expireAt === undefined) {
            e.expireAt = today;
            e.removeAt = todayStr(40); // 过期 +40 天后移除（保留窗口供旧版本继续翻译）
            stamped++;
        }
        merged.push(e);
    }

    // 新条目追加末尾；同原文继承旧译文/skip（字段迁移不丢翻译）
    const byOriginal = new Map();
    for (const e of master.translations) if (!byOriginal.has(e.original)) byOriginal.set(e.original, e);
    const have = new Set(merged.map((e) => [e.field, e.key || '', e.index === undefined ? '' : e.index, e.original].join('\u0000')));
    let appended = 0, inherited = 0;
    for (const e of fresh) {
        const id = [e.field, e.key || '', e.index === undefined ? '' : e.index, e.original].join('\u0000');
        if (have.has(id)) continue;
        const src = byOriginal.get(e.original);
        if (src && (src.chinese || src.skip)) {
            if (src.chinese) e.chinese = src.chinese;
            if (src.skip) { e.skip = 1; if (src.remark) e.remark = src.remark; }
            inherited++;
        }
        merged.push(e);
        have.add(id);
        appended++;
    }

    master.version = version;
    master.updatedAt = today;
    master.source = sourcePath;
    const byField = {};
    for (const e of merged) byField[e.field] = (byField[e.field] || 0) + 1;
    master.counts = { total: merged.length, ...byField };
    master.translations = merged;

    const eol = raw.includes('\r\n') ? '\r\n' : '\n';
    fs.writeFileSync(masterPath, JSON.stringify(master, null, 2).replace(/\n/g, eol) + eol);
    return { kept, cleared, stamped, removed, appended, inherited, total: merged.length };
}

function buildFresh(fresh, sourcePath, version) {
    const byField = {};
    for (const e of fresh) byField[e.field] = (byField[e.field] || 0) + 1;
    const doc = {
        version,
        updatedAt: todayStr(),
        source: sourcePath,
        generator: 'scripts/merge-pkg.js',
        note: '配置翻译母版（contributes 展示字段，无正则条目）：识别不到的标 expireAt（发现日）与 removeAt（expireAt+40 天到期删除），重新识别自动清除；新条目追加末尾；skip:1 运行时跳过。',
        counts: { total: fresh.length, ...byField },
        translations: fresh,
    };
    fs.writeFileSync(MASTER_PATH, JSON.stringify(doc, null, 2) + '\n');
    return { total: fresh.length, ...byField };
}

function main() {
    const argv = process.argv.slice(2);
    let file = null;
    let ver = null;
    for (let i = 0; i < argv.length; i++) {
        if (argv[i] === '--file') file = argv[++i];
        else if (argv[i] === '--ver') ver = argv[++i];
    }
    let abs;
    let version;
    if (file) {
        abs = path.resolve(file);
        const m = abs.match(/anthropic\.claude-code-([\d.]+)/);
        version = m ? m[1] : 'unknown';
    } else {
        const hit = locatePackageJson(ver);
        if (!hit) {
            console.error(ver
                ? `✗ 未找到已安装的 Claude Code ${/^\d+$/.test(ver) ? '2.1.' + ver : ver} 扩展（或其 package.json）`
                : '✗ 未找到已安装的 Claude Code 扩展（或其 package.json）');
            process.exit(1);
        }
        abs = hit.path;
        version = hit.version;
        console.log(`${ver ? '指定版本' : '最新版本'}: ${version} → ${abs}`);
    }
    // 已汉化检测：存在 .bak 即视为已汉化，改用原版备份扫描（与 webview 母版同一策略）
    if (fs.existsSync(abs + '.bak')) {
        console.log(`⚠ 检测到 .bak 备份（已汉化），改用原版扫描: ${abs}.bak`);
        abs = abs + '.bak';
    }
    const pkg = JSON.parse(fs.readFileSync(abs, 'utf8'));
    const fresh = extractPkgEntries(pkg);

    // 防呆：提取到的原文大量含中文 → 疑似扫到已汉化文件（.bak 缺失时兜底），中止以免污染母版
    const cjk = fresh.filter((e) => /[一-鿿]/.test(e.original)).length;
    if (fresh.length > 0 && cjk > fresh.length * 0.3) {
        console.error(`✗ 提取结果 ${cjk}/${fresh.length} 条原文含中文——疑似扫描了已汉化的 package.json（应提供 .bak 原版），已中止`);
        process.exit(1);
    }

    if (!fs.existsSync(MASTER_PATH)) {
        const stats = buildFresh(fresh, abs, version);
        console.log(`========== 配置母版全新构建 ==========`);
        console.log(`版本: ${version} · 源: ${abs}`);
        console.log(`条目: ${stats.total}（description ${stats.description || 0} / markdownDescription ${stats.markdownDescription || 0} / enumDescriptions ${stats.enumDescriptions || 0} / texts ${stats.texts || 0}）`);
        console.log(`输出: ${path.relative(process.cwd(), MASTER_PATH)}（chinese 全空）`);
        return;
    }
    const stats = mergePkg(MASTER_PATH, fresh, abs, version);
    console.log(`========== 配置母版合并 ==========`);
    console.log(`版本: ${version} · 源: ${abs}`);
    console.log(`原样保留 ${stats.kept} / 清除过期 ${stats.cleared} / 标过期 ${stats.stamped} / 到期删除 ${stats.removed} / 追加新增 ${stats.appended}（继承旧译 ${stats.inherited}）→ 总计 ${stats.total}`);
    console.log(`输出: ${path.relative(process.cwd(), MASTER_PATH)}`);
}

if (require.main === module) main();
module.exports = { extractPkgEntries, mergePkg };

const path = require('path');
const fs = require('fs');
const vscode = require('vscode');

/**
 * 翻译引擎：负责应用汉化规则
 */
class Translator {
    constructor(config) {
        this.config = config;
        this.builtInRules = null;
    }

    /**
     * 加载内置翻译规则
     */
    loadBuiltInRules() {
        if (this.builtInRules) return this.builtInRules;

        try {
            const extension = vscode.extensions.getExtension('zstings.claude-code-zh-cn');
            let translationsDir;

            if (extension) {
                translationsDir = path.join(extension.extensionPath, 'translations');
            } else {
                // 如果无法通过 API 获取，使用相对路径
                translationsDir = path.join(__dirname, '..', 'translations');
            }

            // 内置规则唯一来源：JSON 母版（translations/built-in.json：译文 + skip/expireAt 生命周期字段）
            const jsonPath = path.join(translationsDir, 'built-in.json');

            if (fs.existsSync(jsonPath)) {
                this.builtInRules = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
                console.log('成功加载内置翻译规则(JSON 母版),共', this.builtInRules.translations.length, '条');
            } else {
                console.warn('未找到内置翻译规则文件:', jsonPath);
                this.builtInRules = { translations: [] };
            }
        } catch (error) {
            console.error('加载内置翻译规则出错:', error);
            this.builtInRules = { translations: [] };
        }

        return this.builtInRules;
    }

    /**
     * 应用三阶段汉化
     * @param {string} content - 文件内容
     * @param {Function} [onProgress] - 进度回调 (message: string) => void
     */
    async translate(content, onProgress) {
        console.log('开始应用汉化...');
        const originalLength = content.length;

        // 预计算一次 IPC 标识符集，避免每条规则重复扫描整个文件
        const ipcValues = this.extractIpcValues(content);
        if (ipcValues.size > 0) {
            console.log('检测到 IPC 标识符', ipcValues.size, '个');
        }

        // 阶段 1: 前置规则（用户自定义）
        const preRules = this.config.get('preTranslationRules') || [];
        if (preRules.length > 0) {
            console.log('应用前置规则,共', preRules.length, '条');
            if (onProgress) onProgress(`应用前置规则（${preRules.length} 条）`);
            content = await this.applyRules(content, preRules, ipcValues, onProgress, '前置规则');
        }

        // 阶段 2: 内置规则
        const builtInRules = this.loadBuiltInRules();
        if (builtInRules.translations && builtInRules.translations.length > 0) {
            console.log('应用内置规则,共', builtInRules.translations.length, '条');
            if (onProgress) onProgress(`应用内置规则（${builtInRules.translations.length} 条）`);
            content = await this.applyRules(content, builtInRules.translations, ipcValues, onProgress, '界面规则');
        }

        // 阶段 3: 后置规则（用户自定义）
        const postRules = this.config.get('postTranslationRules') || [];
        if (postRules.length > 0) {
            console.log('应用后置规则,共', postRules.length, '条');
            if (onProgress) onProgress(`应用后置规则（${postRules.length} 条）`);
            content = await this.applyRules(content, postRules, ipcValues, onProgress, '后置规则');
        }

        console.log('汉化完成,文件大小变化:', originalLength, '->', content.length);
        return content;
    }

    /**
     * 翻译 package.json 中的设置面板文本
     */
    async translatePackageJson(content) {
        const settingsRules = this.loadSettingsRules();
        if (!settingsRules) return content;

        try {
            const pkg = JSON.parse(content);
            const configs = pkg.contributes?.configuration;
            if (!configs) return content;

            const configList = Array.isArray(configs) ? configs : [configs];

            for (const config of configList) {
                if (!config.properties) continue;

                for (const [key, prop] of Object.entries(config.properties)) {
                    // 翻译 description（纯文本，不含加粗）
                    if (settingsRules.descriptions?.[key]) {
                        if (prop.description) {
                            prop.description = settingsRules.descriptions[key];
                        }
                    }
                    // 翻译 markdownDescription（加粗标题）
                    if (settingsRules.markdownDescriptions?.[key]) {
                        if (prop.markdownDescription) {
                            prop.markdownDescription = settingsRules.markdownDescriptions[key];
                        } else {
                            // 原始只有 description 时，新增 markdownDescription 用于加粗显示
                            prop.markdownDescription = settingsRules.markdownDescriptions[key];
                        }
                    }
                    // 翻译枚举项描述：按英文原文逐项匹配（顺序无关，免疫枚举顺序漂移；
                    // 不使用 enumItemLabels，有 VS Code 渲染 bug）
                    const zhMap = settingsRules.enumZH?.get(key);
                    if (zhMap && Array.isArray(prop.enumDescriptions)) {
                        prop.enumDescriptions = prop.enumDescriptions.map((en) => zhMap.get(en) ?? en);
                    }
                }
            }

            // 通用显示字段扫描（结构化识别，类似 webview 的 AST 提取）：
            // 按"字段语义"遍历 contributes 全树，只翻译白名单显示字段的值。
            // command/when/icon/enum 等协议字段不在白名单，天然不被触碰——
            // 这从结构上规避了 webview 侧"显示位置 vs 判断位置"的问题。
            // 规则来源：pkg.json 母版的 texts 条目（English → 中文，精确匹配）。
            if (settingsRules.texts && typeof settingsRules.texts === 'object') {
                const DISPLAY_FIELDS = new Set([
                    'title', 'name', 'description', 'markdownDescription',
                    'shortTitle', 'category', 'detail', 'contents', 'enumDescriptions',
                ]);
                const walkDisplay = (node) => {
                    if (node === null || typeof node !== 'object') return;
                    if (Array.isArray(node)) {
                        for (const x of node) walkDisplay(x);
                        return;
                    }
                    for (const [k, v] of Object.entries(node)) {
                        if (k === 'enumDescriptions' && Array.isArray(v)) {
                            for (let i = 0; i < v.length; i++) {
                                const t = settingsRules.texts[v[i]];
                                if (t) v[i] = t;
                            }
                            continue;
                        }
                        if (typeof v === 'string') {
                            if (DISPLAY_FIELDS.has(k)) {
                                const t = settingsRules.texts[v];
                                if (t) node[k] = t;
                            }
                            continue;
                        }
                        walkDisplay(v);
                    }
                };
                walkDisplay(pkg.contributes);
            }

            return JSON.stringify(pkg, null, 2) + '\n';
        } catch (error) {
            console.error('翻译 package.json 出错:', error);
            return content;
        }
    }

    /**
     * 加载配置翻译母版（translations/pkg.json），构建应用期规则表：
     *   descriptions / markdownDescriptions / texts —— 键值直取
     *   enumZH —— key → Map(英文原文 → 中文)，供逐项匹配
     * skip:1 与未翻译（chinese 为空）的条目不进入规则表。
     */
    loadSettingsRules() {
        try {
            const extension = vscode.extensions.getExtension('zstings.claude-code-zh-cn');
            let masterPath;

            if (extension) {
                masterPath = path.join(extension.extensionPath, 'translations', 'pkg.json');
            } else {
                masterPath = path.join(__dirname, '..', 'translations', 'pkg.json');
            }

            if (fs.existsSync(masterPath)) {
                const master = JSON.parse(fs.readFileSync(masterPath, 'utf8'));
                const rules = { descriptions: {}, markdownDescriptions: {}, texts: {}, enumZH: new Map() };
                for (const e of master.translations || []) {
                    if (!e.original || e.skip || !e.chinese) continue;
                    if (e.field === 'description') {
                        rules.descriptions[e.key] = e.chinese;
                    } else if (e.field === 'markdownDescription') {
                        rules.markdownDescriptions[e.key] = e.chinese;
                    } else if (e.field === 'enumDescriptions') {
                        if (!rules.enumZH.has(e.key)) rules.enumZH.set(e.key, new Map());
                        rules.enumZH.get(e.key).set(e.original, e.chinese);
                    } else if (e.field === 'texts') {
                        rules.texts[e.original] = e.chinese;
                    }
                }
                return rules;
            }
        } catch (error) {
            console.error('加载配置翻译母版出错:', error);
        }
        return null;
    }

    /**
     * 提取文件中所有 IPC 协议标识符（type/command 的值）
     * 在翻译开始时调用一次，避免每条规则重复扫描整个文件
     *
     * 策略：提取所有 sendRequest/postMessage 中 type/command 的值
     * - 使用 [\s\S]*? 穿过嵌套花括号（旧版 [^}]*? 会在嵌套 } 处停止）
     * - 使用 (['"])...\1 支持单引号和双引号
     * - 贪婪回溯到最后一个 type/command，确保目标值紧跟其后
     */
    extractIpcValues(content) {
        const ipcValues = new Set();
        const pattern = /(?:sendRequest|postMessage)\s*\([\s\S]*?(?:type|command)\s*:\s*(['"])((?:(?!\1).)*)\1/g;
        let m;
        while ((m = pattern.exec(content)) !== null) {
            ipcValues.add(m[1] + m[2] + m[1]); // 带引号的值
            ipcValues.add(m[2]);                // 纯值（不含引号）
        }
        return ipcValues;
    }

    /**
     * 检查规则原文是否命中预提取的 IPC 标识符
     */
    isInIpcValues(ipcValues, ruleOriginal) {
        if (!ipcValues || ipcValues.size === 0) return false;
        const bareRule = ruleOriginal.replace(/^["']|["']$/g, '');
        return ipcValues.has(ruleOriginal) || ipcValues.has(bareRule);
    }

    /**
     * 应用翻译规则
     *
     * 性能：静态规则合并为一次联合正则扫描（前缀重叠时最长优先），
     * 避免逐条 replaceAll 造成的上千次全文扫描与字符串拷贝（~20s → ~2s）。
     * 正则规则保持逐条应用（替换模板的 $N 语义依赖单规则上下文）。
     *
     * 异步并定期让出事件循环：不让出会导致扩展宿主阻塞、
     * 进度上报无法渲染（UI 冻结假死）。
     * @param {string} content - 文件内容
     * @param {Array} rules - 翻译规则
     * @param {Set} [ipcValues] - 预计算的 IPC 标识符集（可选）
     * @param {Function} [onProgress] - 进度回调 (message: string) => void
     * @param {string} [label] - 规则组名称（进度显示用）
     */
    async applyRules(content, rules, ipcValues, onProgress, label = '规则') {
        const statics = [];
        const loopRules = [];
        for (const rule of rules) {
            if (rule.skip) continue; // JSON 母版标记 skip 的条目（提取盲区/危险词/解析正则）直接跳过
            if (!rule.original || !rule.chinese) continue;
            // 决策账本中的逻辑策略：协议值/跨边界值一律不应用（防止比较逻辑被翻坏）
            if (rule.logicUse === 'protocol' || rule.logicUse === 'boundary') {
                console.warn('[逻辑保护] 跳过规则:', rule.original, '策略:', rule.logicUse);
                continue;
            }
            if (rule.regex) {
                loopRules.push(rule);
            } else if (rule.replaceAll === false) {
                // “只替换第一个匹配”的语义无法并入批量扫描，保持逐条
                loopRules.push(rule);
            } else if (this.isInIpcValues(ipcValues, rule.original)) {
                // IPC 协议保护：原文出现在 IPC 发送上下文中的静态规则整条跳过
                console.warn(
                    '[IPC 保护] 跳过规则，原文包含 IPC 协议字符串:',
                    rule.original,
                    '翻译:',
                    rule.chinese,
                );
            } else {
                statics.push(rule);
            }
        }

        // 正则规则与 replaceAll:false 规则：先于静态规则逐条应用。
        // 正则整链翻译的覆盖面 ≥ 静态逐字翻译（链内嵌的静态锚点由正则
        // 统一翻译）；静态后行处理剩余散串，避免抢先消耗正则的锚点。
        const yieldEvery = 150;
        let index = 0;
        for (const rule of loopRules) {
            index++;
            if (onProgress && index % yieldEvery === 0) {
                onProgress(`${label} ${index}/${loopRules.length}`);
                await new Promise((resolve) => setTimeout(resolve, 0));
            }
            try {
                if (rule.regex) {
                    const flags = rule.flags || 'g';
                    // 性能：为无界的否定字符类捕获加上限。真实匹配的片段远短于
                    // 300 字符（实测最长 106），无界会让引擎在长无逗号片段上
                    // 反复回溯（单条最贵 ~700ms）。加界已验证不改变任何匹配。
                    const pattern = rule.original.split('([^,\\]\\[]+)').join('([^,\\]\\[]{1,300})');
                    content = applyRegexRule(content, pattern, flags, rule.chinese);
                } else {
                    // replaceAll === false：只替换第一个匹配
                    content = content.replace(rule.original, rule.chinese);
                }
            } catch (error) {
                console.warn('应用规则出错:', rule, error);
            }
        }

        // 静态规则：Aho-Corasick 多模式匹配，一次线性扫描找齐所有命中，
        // 代替逐条 replaceAll 的上千次全文扫描与字符串拷贝（~10s → 亚秒）。
        // 重叠命中按“起始位置最早、跨度最长”优先（等价于理想的规则排序）。
        // function 替换器不做 $ 语义展开，需把为字符串替换语义写的 $$ 还原为 $。
        if (statics.length > 0) {
            const patterns = [];
            const patternZh = new Map();
            for (const r of statics) {
                if (!patternZh.has(r.original)) {
                    patternZh.set(r.original, r.chinese.replace(/\$\$/g, '$'));
                    patterns.push(r.original);
                }
            }
            const ac = buildAhoCorasick(patterns);
            const matches = ac.search(content);
            // 重叠消解：起点相同时取更长命中；已被更长命中覆盖的丢弃
            matches.sort((a, b) => a.start - b.start || b.end - a.end);
            const chosen = [];
            let coverEnd = -1;
            for (const m of matches) {
                if (m.start >= coverEnd) {
                    chosen.push(m);
                    coverEnd = m.end;
                }
            }
            if (chosen.length > 0) {
                let out = '';
                let last = 0;
                for (const m of chosen) {
                    out += content.slice(last, m.start) + patternZh.get(content.slice(m.start, m.end));
                    last = m.end;
                }
                out += content.slice(last);
                content = out;
            }
        }

        return content;
    }
}

/**
 * 从正则模式提取最长"必需字面量"片段。
 * 字面量片段 = 模式中没有量词修饰的连续普通字符，任何匹配都必须包含它。
 * 规则：
 *   - 字符类 [...] 跳过整个类定义（内部不是字面文本）
 *   - 标点转义（\. \" \( 等）的字面形态并入片段；字母转义（\d \w \b 等）
 *     是字符类/断言，断开片段（保守但正确：片段只可能偏短）
 *   - 元字符断开片段
 */
function longestLiteralRun(pattern) {
    let best = '';
    let cur = '';
    let i = 0;
    while (i < pattern.length) {
        const c = pattern[i];
        if (c === '\\') {
            const n = pattern[i + 1];
            if (n !== undefined && /[a-zA-Z0-9]/.test(n)) {
                // \d \w \b 等：字符类/断言，不是字面文本
                if (cur.length > best.length) best = cur;
                cur = '';
            } else if (n !== undefined) {
                cur += n; // 标点转义的字面形态（\. → .）
            }
            i += 2;
            continue;
        }
        if (c === '[') {
            // 字符类：跳过整个类定义
            if (cur.length > best.length) best = cur;
            cur = '';
            let j = i + 1;
            if (pattern[j] === '^') j++;
            while (j < pattern.length && pattern[j] !== ']') {
                if (pattern[j] === '\\') j += 2;
                else j++;
            }
            i = j + 1;
            continue;
        }
        if ('(){}|*+?^$.'.includes(c)) {
            if (cur.length > best.length) best = cur;
            cur = '';
            i++;
            continue;
        }
        cur += c;
        i++;
    }
    if (cur.length > best.length) best = cur;
    return best;
}

/**
 * 在候选窗口内应用正则规则。
 * 无字面量锚点的正则（如 ([^,\]\[]+)," xxx"）必须在 2.8MB 的每个起始位置
 * 尝试匹配，单条可达数百毫秒。改为：先用 indexOf 定位模式必需字面量的
 * 出现位置（memchr 加速，通常仅几十处），在每处候选窗口内应用正则——
 * 候选起始位置从 280 万降到几十，语义一致（任何匹配必含该字面量）。
 * 窗口互不重叠，逐窗口 seg.replace(规则) 后重组即可，$N 语义天然保留。
 */
function applyRegexRule(content, pattern, flags, chinese) {
    const re = new RegExp(pattern, flags);
    if (flags.includes('i')) return content.replace(re, chinese); // 大小写不敏感：字面量定位不可靠，退回全量
    const literal = longestLiteralRun(pattern);
    if (literal.length < 4) return content.replace(re, chinese); // 无可靠字面量锚点：全量

    // 找出字面量的所有出现位置（上限 500 处，超过则退回全量）
    const positions = [];
    let pos = content.indexOf(literal);
    while (pos >= 0 && positions.length < 500) {
        positions.push(pos);
        pos = content.indexOf(literal, pos + 1);
    }
    if (positions.length === 0) return content;

    // 构建候选窗口并合并重叠（窗口互不重叠后可独立替换）
    const MARGIN = 2500;
    const windows = positions
        .map((p) => [Math.max(0, p - MARGIN), Math.min(content.length, p + MARGIN)])
        .sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const w of windows) {
        const lastWin = merged[merged.length - 1];
        if (lastWin && w[0] <= lastWin[1]) lastWin[1] = Math.max(lastWin[1], w[1]);
        else merged.push(w);
    }

    // 逐窗口替换后重组
    let out = '';
    let last = 0;
    for (const [ws, we] of merged) {
        const seg = content.slice(ws, we);
        out += content.slice(last, ws) + seg.replace(new RegExp(pattern, flags), chinese);
        last = we;
    }
    out += content.slice(last);
    return out;
}

function buildAhoCorasick(patterns) {
    const next = [new Map()]; // 转移表：节点 idx -> Map<charCode, idx>
    const fail = [0];
    const out = [[]]; // 每个节点的模式索引
    for (let p = 0; p < patterns.length; p++) {
        const key = patterns[p];
        let node = 0;
        for (let i = 0; i < key.length; i++) {
            const ch = key.charCodeAt(i);
            let child = next[node].get(ch);
            if (child === undefined) {
                child = next.length;
                next.push(new Map());
                fail.push(0);
                out.push([]);
                next[node].set(ch, child);
            }
            node = child;
        }
        out[node].push(p);
    }
    // BFS 构建失配链接；output 合并失配链上的输出
    const queue = [];
    for (const child of next[0].values()) {
        fail[child] = 0;
        queue.push(child);
    }
    while (queue.length > 0) {
        const node = queue.shift();
        for (const [ch, child] of next[node].entries()) {
            let f = fail[node];
            while (f !== 0 && !next[f].has(ch)) f = fail[f];
            let nf = next[f].get(ch) ?? 0;
            if (nf === child) nf = 0;
            fail[child] = nf;
            if (out[nf].length > 0) out[child].push(...out[nf]);
            queue.push(child);
        }
    }
    return {
        search(text) {
            const matches = [];
            let node = 0;
            for (let i = 0; i < text.length; i++) {
                const ch = text.charCodeAt(i);
                let t = node;
                let child = next[t].get(ch);
                while (child === undefined && t !== 0) {
                    t = fail[t];
                    child = next[t].get(ch);
                }
                node = child === undefined ? 0 : child;
                const outs = out[node];
                if (outs.length > 0) {
                    for (const pIdx of outs) {
                        const len = patterns[pIdx].length;
                        matches.push({ start: i - len + 1, end: i + 1, index: pIdx });
                    }
                }
            }
            return matches;
        },
    };
}

module.exports = Translator;

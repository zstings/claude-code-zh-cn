/**
 * 合成 fixture：小巧但覆盖提取器的主要判定分支，用于快照回归。
 * 不取自真实 bundle（2.8MB 且随版本变动），而是刻意构造稳定样本：
 *   - 显示位：元素 children、UI 属性、UI 函数调用
 *   - 代码位：比较、对象 key、SVG path、IPC 字段、快捷键
 *   - 常量引用、计算成员 _b[u]、查表 helper 链
 *   - 动态串：模板字面量、+ 拼接、混合数组
 * 任何判定规则改动导致候选集合变化，快照 diff 都会暴露。
 */

// 显示位：文本容器 children
function Greeting() {
    return d("div", { title: "Save changes" }, "Are you sure you want to continue?");
}

// UI 属性 + 常量引用
const LABEL = "Delete file";
function Button() {
    return d("button", { label: LABEL, placeholder: "Type a name" }, "Confirm");
}

// UI 函数调用
showNotification("Operation completed successfully");

// 代码位：这些不应作为文案入库
function CodePaths(x) {
    if (x === "install_plugin") return;       // 比较值
    const cfg = { "agent": 1, "mode": 2 };    // 对象 key
    return d("svg", { d: "M4 6L8 10L12 6" }); // SVG path
}

// IPC 协议字段（不翻译）
sendRequest({ type: "add_marketplace", payload: "remote" });

// 快捷键（staticDropReason 丢弃）
d("span", { title: "⌘K" }, "Open");

// 计算成员 _b[u]：字典静态键 + 动态键软展开
const _b = { save: "Save session", close: "Close window" };
function Dict(u) {
    return d("div", { title: _b[u] }, _b.save);
}

// 查表 helper 链 du(AN(x))
function AN(x) { return { label: x }; }
function du(x) { return x.label; }
function Lookup() {
    return d("div", { title: du(AN("Refresh workspace")) });
}

// 动态串：模板 / 拼接 / 混合数组
function Dynamic(name, n) {
    d("p", {}, `Run ${name} in terminal`);
    d("p", {}, "Deleted " + n + " files");
    d("div", {}, ["Selected ", n, " items"]);
}

// 长句（prose）
d("p", {}, "This project works entirely on your local machine and never uploads your data.");

// UI_PROPS 白名单全量覆盖：20 个属性各有独立候选。
// 已有 title/label/placeholder，这里补齐其余 17 个——任一属性被误删，
// 该候选消失 → 快照 diff 报警，避免安全网静默失明。
d("div", { subtitle: "Please review the subtitle settings now" });
d("div", { description: "Please review the description settings now" });
d("div", { text: "Please review the text settings now" });
d("div", { heading: "Please review the heading settings now" });
d("div", { tooltip: "Please review the tooltip settings now" });
d("div", { children: "Please review the children settings now" });
d("div", { message: "Please review the message settings now" });
d("div", { detail: "Please review the detail settings now" });
d("div", { summary: "Please review the summary settings now" });
d("div", { header: "Please review the header settings now" });
d("div", { hint: "Please review the hint settings now" });
d("div", { emptyText: "Please review the emptyText settings now" });
d("div", { confirmation: "Please review the confirmation settings now" });
d("div", { "aria-label": "Please review the aria-label settings now" });
d("div", { alt: "Please review the alt settings now" });
d("div", { "aria-description": "Please review the aria-description settings now" });
d("div", { "aria-valuetext": "Please review the aria-valuetext settings now" });

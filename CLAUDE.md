# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个 **Claude Code for VS Code 扩展的中文汉化工具**。通过 VS Code 扩展对 Claude Code 的 `webview/index.js` 文件进行字符串替换，将英文界面文本转换为中文。

该项目是一个 **VS Code 扩展**，安装后自动汉化 Claude Code 扩展的界面。

## 常用命令

### 开发相关命令

```bash
# 识别最新版 bundle 并合并 json 母版（默认行为，开发主入口）
pnpm run extract

# 识别指定版本（"340" 或 "2.1.340" 均可，有无平台后缀均可）
pnpm run extract -- --ver 340

# 扫描最新版扩展的 package.json 并精准合并配置母版（同上生命周期，无正则条目）
pnpm run merge-pkg

# 指定版本（"340" 或 "2.1.340" 均可）
pnpm run merge-pkg -- --ver 340

# 套用目录后扫描残留英文（结果安全网）
pnpm run check

# 对本机各已安装版本做模拟翻译并三层校验：语法（硬失败）/ 结构等价 / 逻辑位（告警）
pnpm run verify

# 全部单元检查（IPC 保护 / 目录不变量 / 提取器回归快照+判定轨迹）
pnpm run test

# 解释某个字符串在提取管线里的判定（为何被翻/为何不翻），不写母版
node scripts/extract-ast.js --explain "Save changes"

# 刷新提取器快照（仅规则预期变更时；务必人工审阅 diff）
node test/extract-ast.test.js --update

# 代码检查（ESLint）
pnpm run lint

# 打包 VS Code 扩展
pnpm run build
```

## 高层架构

### 核心模块

- [lib/locator.js](lib/locator.js) - 扩展定位器，查找 Claude Code 的 `webview/index.js` 和 `package.json`
- [lib/translator.js](lib/translator.js) - 翻译引擎，实现三阶段汉化（前置→内置→后置）+ 设置面板翻译
- [lib/backup.js](lib/backup.js) - 备份管理器，创建和还原 `.bak` 备份
- [lib/config.js](lib/config.js) - 配置管理器，读取用户自定义规则
- [translations/built-in.json](translations/built-in.json) - 内置 webview 翻译规则母版（**运行时唯一规则源**；`--clean --merge` 维护，含 skip/expireAt/removeAt 生命周期字段）
- [translations/pkg.json](translations/pkg.json) - 配置翻译母版（package.json 展示文案；`scripts/merge-pkg.js` 维护，含 expireAt/removeAt 生命周期，无正则条目）
- [scripts/extract-ast.js](scripts/extract-ast.js) - AST 提取器：SWC 解析上游 bundle，语义锚点提取文案、自动生成动态正则候选，并维护母版生命周期（识别不到且源码确无 → 标 expireAt，+40 天移除；源码仍在 = 提取盲区不标）。可观测性：`--explain <文本>` 输出判定轨迹；每次提取报告**提取覆盖率**。核心流水线 `extractFromSource()` 由生产与 `test/extract-ast.test.js` 共用
- [test/extract-ast.test.js](test/extract-ast.test.js) - 提取器回归安全网：合成 fixture 快照（`--update` 刷新）、纯函数表驱动、历史 bug、判定轨迹与覆盖率断言

**重要说明**：
- Claude Code 的界面文本位于 `webview/index.js` 而非 `extension.js`
- 设置面板文本位于 Claude Code 扩展的 `package.json` 的 `contributes.configuration.properties` 中
- 扩展自动查找并汉化 `webview/index.js` 和 `package.json`
- 支持用户通过配置添加前置和后置翻译规则

### 使用场景

**典型工作流程：**

1. 用户安装本 VS Code 扩展
2. 扩展自动定位 Claude Code 的 `webview/index.js`
3. 自动创建备份并应用汉化
4. 重启 VS Code 使变更生效

## 技术栈

- **Node.js** - 脚本运行环境
- **pnpm** - 包管理器
- **VS Code Extension API** - 类型定义（@types/vscode）

## 项目文件说明

| 文件 | 说明 |
|------|------|
| [extension.js](extension.js) | VS Code 扩展入口 |
| [package.json](package.json) | 项目配置和依赖定义 |
| [lib/](lib/) | 核心模块（locator、translator、backup、config） |
| [translations/built-in.json](translations/built-in.json) | 内置 webview 翻译规则母版（扫描合并 + 人工翻译，运行时唯一来源；`built-in.js` 已移除） |
| [translations/pkg.json](translations/pkg.json) | 配置翻译母版（contributes 展示文案，`merge-pkg` 维护） |
| [README.md](README.md) | 项目说明 |
| [CHANGELOG.md](CHANGELOG.md) | 版本更新日志 |

## 已知问题与限制

### IPC 协议保护

翻译引擎内置 IPC 协议保护机制。`applyRules()` 在执行非正则规则替换前，会检测规则原文是否出现在
`sendRequest({type:...})` 或 `postMessage({type/command:...})` 的 IPC 发送上下文中。

如果检测到 IPC 上下文，整个规则将被跳过并输出警告日志（前缀 `[IPC 保护]`）。

**添加翻译规则时注意**：
- 不要翻译 IPC 协议标识符（如 `install_plugin`、`add_marketplace` 等 snake_case 标识符）
- 如果规则原文可能出现在 IPC 发送上下文中，该规则会被自动跳过
- 此保护仅对非正则规则生效（正则规则需要人工审核）
- 运行测试：`node test/ipc-protection.test.js`

1. **侵入式修改**
   - 直接修改已安装的 Claude Code 扩展文件
   - Claude Code 更新时会覆盖汉化，需重新运行扩展

2. **局限性**
   - 纯字符串替换方式，无法处理动态生成的文本
   - 无法本地化 UI 布局、图标等非文本元素

## 开发注意事项

- 修改汉化规则时，编辑 [translations/built-in.json](translations/built-in.json) 中的 `chinese` 字段（`original`/`expireAt`/`removeAt` 由 `pnpm run extract` 维护）
- 判定某条字符串不该翻：在母版条目上打 `"skip": 1` + `remark`（运行时直接跳过）；不要塞无标记的空译文
- 每条规则包含 `original`（英文原文）和 `chinese`（中文翻译）；skip 条目 `chinese` 为空、带 `skip:1` 与 `remark`（跳过原因）
- 支持正则表达式：设置 `"regex": true` 和 `"flags": "g"`
- 更新前运行 `pnpm run lint` 检查代码质量
- 打包扩展前确保检查通过：`pnpm run test`

### 母版维护与扫描

**发布目录 = `translations/built-in.json` 母版（运行时唯一规则源）。“该不该翻”直接体现在母版上：不翻的条目打 `"skip": 1` + `remark`（运行时直接跳过）。原 `decisions.json` 决策账本与待办队列管线已随 `built-in.js` 一并移除。**

`pnpm run extract`（默认）的识别与精准合并：

```
候选 → 标记/连接词过滤（blacklist/shortcut/marker/连接词）→ 丢弃
       显示位短词（无空白单 token）→ 全量分类后裁决：裸词第0候选（值不逃逸且
       全部出现都在显示位）→ 结构锚定（UI 属性对/元素标签/UI 调用名，同样校验）
       → 分诊丢弃；值逃逸（变量初始化器/赋值/return）不做裸词；中性位短词 → 丢弃
       （裸短词全局替换会误伤同形的常量/比较/Set 代码位，如工具名 "Read"）
       锚点前缀含压缩变量（ae/OLt/r.notice…）→ 自动转捕获组正则（改名免疫，
       中文侧 $N 引用），字面锚只保留无压缩变量的稳定形态
动态候选：弱锚点（纯连接词静态段）/ 零命中 / 编译失败 → 丢弃
合并时同尾词新锚点自动继承旧条目译文（前缀失效换代不丢翻译）
其余 → 合并进母版：译文/skip 原样保留；识别不到且源码确无 → 标 expireAt
       （+40 天 removeAt 到期删除）；源码仍在 = 提取盲区不标；新候选追加末尾
```

- **母版没有无标记的空译文**（空译文必带 `skip:1` + `remark`），新候选翻译或打标后再提交
- 动态候选的静态段只有连接词（`" of "`、`" and"`）时自动忽略（weak-anchor）——语序无法推断，不进母版
- 不变量检查：`pnpm run test`（空译文/skip 配对 / 重复原文 / 时间戳成对 / 正则无二次包裹）
- 全量叶子对账：每次扫描独立遍历 AST，任何"像人话但提取流程没看见"的字面量都会兜底为中性候选（进母版），不依赖手写样例

### 设置面板翻译规范（重要！踩坑记录）

设置面板的翻译目标是 Claude Code 扩展的 `package.json` 中的 `contributes.configuration.properties`。规则母版是 [translations/pkg.json](translations/pkg.json)（无正则条目；由 `pnpm run merge-pkg -- --file <path>` 扫描扩展 package.json 精准合并，识别不到的标 `expireAt`/`removeAt`，重新识别自动清除）。

**⚠️ 严禁操作**：
1. **不要删除 `description` 字段** — VS Code Settings UI 要求保留 `description`，删除后整个设置项会消失
2. **不要用 `description` → `markdownDescription` 转换** — 会导致设置项渲染异常（黑块、布局错乱）
3. **不要在描述中用 `\n` 换行** — VS Code 设置面板不渲染 JSON 中的 `\n` 为换行
4. **不要设置 `title` 字段** — VS Code 对单个设置不支持 `title`，设置名从 key 自动生成（如 `initialPermissionMode` → "Initial Permission Mode"），无法覆盖
5. **不要使用 `enumItemLabels`** — VS Code 1.126.0 有已知 bug（[#243901](https://github.com/microsoft/vscode/issues/243901)），会导致下拉菜单空白、黑块。等官方修复后再使用

**✅ 正确操作**：
- **只替换现有字段的值**，不新增、不删除字段
- 标题翻译格式：`中文标题：描述文本`（冒号连接，放在 description 里）
- 枚举下拉选项：用 `enumDescriptions`（稳定无 bug），在每个英文选项下方显示中文描述
- `usePythonEnvironment` 用的是 `markdownDescription`（含链接），翻译时保持 markdown 格式

**translator.js 翻译逻辑**：
```
for each property:
  if pkg母版 descriptions[key] exists:
    if prop.description exists → replace prop.description (不删除!)
    if prop.markdownDescription exists → replace prop.markdownDescription (不删除!)
  枚举：按英文原文逐项匹配 prop.enumDescriptions[i]（顺序无关；不用 enumItemLabels）
  contributes 全树展示字段（title/name/contents…）→ texts 英文精确匹配
  （skip:1 与未翻译条目不进入规则表）
```

## 仓库历史备注（2026-12-16 记）

- **项目与仓库均始于 2026-01-30**（首个提交即项目起点，此前无更早历史）。
- **2026-02～03 扩展曾被下架**（当时误用了官方图标）。**重新上架的起点是 `307ee67`（2026-03-16，`refactor: 更新包名和分类信息`）**：包名由 `claude-code-zh-cn` 改为 `claude-code-zhcn`（即新的扩展 ID；03-25 的 `2bf0ca3` 又修正了一次大小写格式）。
- **2026-03-17 批量重写**：LICENSE.txt 的文案复制自旧项目，其中沿袭来一个错误的历史署名，为清除它对当时全部 26 个提交做了批量重写。副作用是这些提交的 committer date 被工具重置为操作当天（挤成同一天）。旧署名已验证在当前全历史中零残留；LICENSE 中的 2025 年份同样来自旧项目模板，与项目实际起始时间无关。
- **2026-12-16 日期修复**：将上述 26 个提交的 committer date 恢复为 author date（正常提交两者本就相同，故等同于复原）。提交内容、作者、提交信息零变化（新旧主干 `git diff` 为空）；因 git 哈希链传导，全部 106 个 SHA 变更并已 force push。
- **回滚备份（未经确认不得删除）**：分支 `backup/pre-date-fix-20261216`（本地与远端各一份）保存重写前的完整历史。反悔命令：`git push --force origin backup/pre-date-fix-20261216:main`。确认无需回滚后方可删除该分支。

## 未来改进方向

1. 更新 README.md，移除过时内容
2. 考虑采用更规范的 i18n 框架
3. 实现 VS Code 扩展的完整激活逻辑（补充 extension.js）

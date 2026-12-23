# [非官方] Claude Code for VS Code 简体中文汉化包

**本扩展是由社区开发的非官方汉化补丁，旨在为 Claude Code for VS Code 提供简体中文界面支持。**

注意：本项目与 Anthropic 官方或 Claude 团队无任何关联。

## 功能特性

- ✅ **自动汉化**：VS Code 启动时自动应用汉化，检测到 Claude Code 更新后自动重新应用
- ✅ **双目标汉化**：同时覆盖聊天界面（`webview/index.js`）与设置面板（扩展 `package.json`）
- ✅ **三阶段规则**：前置规则 → 内置规则（母版） → 后置规则，支持正则
- ✅ **一键菜单**：状态栏按钮弹出命令菜单，应用 / 重新加载 / 还原 / 配置一步直达
- ✅ **轻量生效**：应用成功后可选择"重载页面"（仅刷新 Webview），无需重启整个窗口
- ✅ **自动备份**：修改前自动创建 `.bak` 备份，可随时一键还原
- ✅ **IPC 协议保护**：自动跳过可能命中通信协议标识符的规则，避免改坏功能
- ✅ **应用进度提示**：分阶段显示进度，大批量规则下不再假死

## 使用方法

### 状态栏（推荐入口）

点击右下角 `Claude Code 汉化` 按钮，弹出命令菜单：

| 菜单项 | 作用 |
|---|---|
| 应用汉化 | 将翻译规则应用到 Claude Code |
| 重新加载汉化 | 还原后重新应用（强制） |
| 还原原版 | 将已汉化的文件还原为原版 |
| 打开配置 | 打开扩展设置 |
| 重启窗口 | 重新加载 VS Code 窗口 |
| 重载页面 | 仅重载所有 Webview（含 Claude Code），立即用上新汉化 |

### 命令面板

按 `Ctrl+Shift+P`（macOS 为 `Cmd+Shift+P`）输入"汉化"：

- **Claude Code 汉化: 应用汉化**
- **Claude Code 汉化: 重新加载汉化**
- **Claude Code 汉化: 还原原版**
- **Claude Code 汉化: 打开配置**

应用或还原成功后的通知里也提供 **重载页面** / **立即重新加载** 按钮。

## 配置选项

在 VS Code 设置中搜索 `claudeCodeZhCn`：

- **autoApplyOnStartup** (默认: `true`)
  VS Code 启动时自动应用汉化

- **autoApplyOnUpdate** (默认: `true`)
  检测到 Claude Code 更新时自动重新应用汉化

- **createBackup** (默认: `true`)
  应用汉化前创建备份文件

- **showNotifications** (默认: `true`)
  显示操作完成的通知

- **claudeCodeExtensionId** (默认: `"Anthropic.claude-code"`)
  Claude Code 扩展的 ID（格式：Publisher.ExtensionName），需与实际安装的扩展匹配

### 自定义翻译规则

#### 前置规则 (preTranslationRules)

在内置规则之前执行：

```json
{
  "claudeCodeZhCn.preTranslationRules": [
    { "original": "My Custom Text", "chinese": "我的自定义文本", "regex": false }
  ]
}
```

#### 后置规则 (postTranslationRules)

在内置规则之后执行，可覆盖内置翻译：

```json
{
  "claudeCodeZhCn.postTranslationRules": [
    { "original": "Ask before edits", "chinese": "编辑前询问", "regex": false }
  ]
}
```

#### 正则规则

```json
{
  "claudeCodeZhCn.postTranslationRules": [
    { "original": "\\bfile\\b", "chinese": "文件", "regex": true, "flags": "gi" }
  ]
}
```

## 工作原理

1. **定位扩展**：优先通过 VS Code API 查找 Claude Code 扩展，失败时回退到目录搜索
2. **备份原版**：修改前创建 `.bak` 备份（已有备份不会覆盖）
3. **应用规则**：
   - 聊天界面 `webview/index.js`：正则规则先行（锚点不被静态规则抢占），静态规则经 Aho-Corasick 多模式匹配一次线性扫完
   - 设置面板 `package.json`：按字段语义替换 `contributes` 展示文案（不删字段、不改结构）
   - 正则规则若命中 `sendRequest`/`postMessage` 等 IPC 发送上下文会整条跳过并告警
4. **提示生效**：通知中可选"重载页面"（刷新 Webview 即可）或"重启窗口"

## 开发

### 常用命令

```bash
pnpm run extract      # 识别最新版 bundle 并合并翻译母版（--ver 348 指定版本）
pnpm run merge-pkg    # 扫描扩展 package.json 合并设置面板母版
pnpm run check        # 套用全部规则到原版并扫描残留英文（结果安全网）
pnpm run test         # 单元检查（IPC 保护 / 母版不变量）
pnpm run lint         # ESLint
pnpm run build        # 打包 VS Code 扩展（vsce package）
pnpm run extract -- --ver 356; pnpm run merge-pkg -- --ver 356
```

### 项目结构

```
├── lib/
│   ├── locator.js        # 扩展定位器（webview/index.js 与 package.json）
│   ├── translator.js     # 翻译引擎（正则先行 + Aho-Corasick + IPC 保护）
│   ├── backup.js         # 备份管理
│   └── config.js         # 用户配置（前置/后置规则）
├── scripts/
│   ├── extract-ast.js    # AST 提取器（SWC 解析、语义锚点、母版生命周期）
│   ├── merge-pkg.js      # 设置面板母版合并
│   └── check-residual.js # 残留英文扫描（自动排除 skip 与注入键）
├── test/                 # IPC 保护 / 目录不变量测试
├── translations/
│   ├── built-in.json     # webview 翻译规则母版（运行时唯一规则源）
│   └── pkg.json          # 设置面板翻译母版
├── extension.js          # 扩展入口
└── .github/workflows/    # 推送版本 tag 自动构建 Release
```

### 发布

更新 `package.json` 版本号与 CHANGELOG → 提交 → 推送版本 tag（如 `2.1.4`），
CI 自动校验版本一致性、构建 VSIX、抽取该版本更新日志并上传 GitHub Release。

## 已知限制

1. **侵入式修改**：直接修改已安装的 Claude Code 扩展文件；Claude Code 更新会覆盖汉化（本扩展会自动重新应用，或手动点"重新加载汉化"）
2. **纯文本替换**：无法处理运行时动态拼接、来自原生 CLI（`claude.exe`）经 IPC 传入的数据文案——这类文本只能在界面展示点做定点注入
3. **只汉化文本**：UI 布局、图标等非文本元素不在范围内

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 相关链接

- [Claude Code 官方文档](https://docs.anthropic.com/claude/docs)
- [VS Code 扩展开发文档](https://code.visualstudio.com/api)

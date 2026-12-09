/*!
 * Claude Code 内置汉化规则
 * 本文件由 scripts/extract-ast.js 于 2026-12-09 自动生成，可整体重新生成；
 * 但 chinese 字段的人工填写会被保留，请放心编辑翻译内容。
 *
 * 不变式：本文件每一条都必须有非空译文；待定项只存在于 scripts/out/pending.json。
 * 提取来源: Claude Code 2.1.340 webview/index.js（AST 语义锚点提取）
 * 目录版本: 1.0.0    规则总数: 2275
 *   生效: 1786    保留期(未命中): 489
 *
 * 生命周期说明：
 *   - 规则在扫描中未命中时进入"保留期"（默认 30 天），注释中标注标记日期与到期日期；
 *     到期自动移除（统计打印在控制台）。
 *   - 保留期内旧版本 Claude Code 仍可命中这些规则，不会因升级汉化包而漏翻。
 *   - 若原文在到期前重新出现，规则自动回到"生效"区。
 */
module.exports = {
    version: "1.0.0",
    description: "Claude Code 内置汉化规则",
    updatedAt: "2026-12-09",
    translations: [
        // ================= 生效规则（1786 条） =================
        {"original":"`\\$\\{([^}]+)\\} input, \\$\\{([^}]+)\\} output, \\$\\{([^}]+)\\} cache read, \\$\\{([^}]+)\\} cache write`","chinese":"`${$1} 输入，${$2} 输出，${$3} 缓存读取，${$4} 缓存写入`","regex":true,"flags":"g"},
        {"original":"\"Skills and agents\"","chinese":"\"技能与智能体\""},
        {"original":"\"What Claude sees\"","chinese":"\"Claude 看到的内容\""},
        {"original":"\"Security\"","chinese":"\"安全\""},
        {"original":"\"Background\"","chinese":"\"后台\""},
        {"original":"\"Notices\"","chinese":"\"通知\""},
        {"original":"\"Interface\"","chinese":"\"界面\""},
        {"original":"\"Ready to code?\"","chinese":"\"准备好开始写代码了吗？\""},
        {"original":"\"Let's write something worth deploying.\"","chinese":"\"别写烂代码了，写点能跑上线的吧。\""},
        {"original":"\"Type /model to pick the right tool for the job.\"","chinese":"\"输入 /model 为当前任务选择合适的工具。\""},
        {"original":"\"Highlight any text and press\"","chinese":"\"选中文本并按下\""},
        {"original":"\"to chat about it\"","chinese":"\"来讨论它。\""},
        {"original":"\"Make a CLAUDE.md file for instructions Claude will read every single time.\"","chinese":"\"创建一个 CLAUDE.md 文件，用于存放 Claude 每次都会读取的指令。\""},
        {"original":"\"No matching commands\"","chinese":"\"没有匹配的指令\""},
        {"original":"\"Manage plugins\"","chinese":"\"管理插件\""},
        {"original":"\"Open Claude Code Extension configuration\"","chinese":"\"打开 Claude Code 扩展配置\""},
        {"original":"\"Enable Remote Control for all sessions\"","chinese":"\"为所有会话开启远程控制\""},
        {"original":"\"Show only your prompts and Claude's responses\"","chinese":"\"仅显示您的提示词与 Claude 的回复\""},
        {"original":"\"Focus view\"","chinese":"\"专注视图\""},
        {"original":"\"View help docs\"","chinese":"\"查看帮助文档\""},
        {"original":"\"Open help documentation\"","chinese":"\"打开帮助文档\""},
        {"original":"\"Open Claude in Terminal\"","chinese":"\"在终端中打开 Claude\""},
        {"original":"\"Open a new Claude instance in the Terminal\"","chinese":"\"在终端中开启新的 Claude 实例\""},
        {"original":"\"Thinking\"","chinese":"\"深度思考\""},
        {"original":"\"Drop to attach as context\"","chinese":"\"拖拽至此作为上下文引用\""},
        {"original":"\"Account & Usage\"","chinese":"\"账户与用量\""},
        {"original":"to attach selected text","chinese":"以附加选中文本"},
        {"original":"to focus or unfocus Claude","chinese":"以聚焦或取消聚焦 Claude 窗口"},
        {"original":"\"Plugins\"","chinese":"\"插件\""},
        {"original":"\"Output styles\"","chinese":"\"输出样式\""},
        {"original":"\"Hooks\"","chinese":"\"钩子\""},
        {"original":"\"Memory\"","chinese":"\"记忆\""},
        {"original":"\"Permissions\"","chinese":"\"权限管理\""},
        {"original":"\"Untitled\"","chinese":"\"无标题\""},
        {"original":"\"Switch account\"","chinese":"\"切换账户\""},
        {"original":"\"Report a problem\"","chinese":"\"报告问题\""},
        {"original":"\"Show command menu (/)\"","chinese":"\"显示命令菜单 (/)\""},
        {"original":"\"Add\"","chinese":"\"添加\""},
        {"original":"\"No marketplaces configured. Add one above to discover plugins.\"","chinese":"\"尚未配置市场。请在上方添加一个市场以探索插件。\""},
        {"original":"\"Press\"","chinese":"\"按下\""},
        {"original":"\"New session\"","chinese":"\"开启新会话\""},
        {"original":"\"User cancelled the edit\"","chinese":"\"用户取消了编辑\""},
        {"original":"\"User cancelled the write\"","chinese":"\"用户取消了写入\""},
        {"original":"\"Bypass permissions\"","chinese":"\"绕过权限验证\""},
        {"original":"Showing Claude your current file selection","chinese":"正在向 Claude 显示当前选中的文件"},
        {"original":"\"Concocting\"","chinese":"\"正在构思\""},
        {"original":"\"Forging\"","chinese":"\"正在生成代码\""},
        {"original":"\"Support\"","chinese":"\"支持\""},
        {"original":"\"Settings\"","chinese":"\"设置\""},
        {"original":"\"Slash Commands\"","chinese":"\"斜杠命令\""},
        {"original":"\"Customize\"","chinese":"\"自定义\""},
        {"original":"\"Model\"","chinese":"\"模型\""},
        {"original":"\"Context\"","chinese":"\"上下文\""},
        {"original":"\"Learn more\"","chinese":"\"了解更多\""},
        {"original":"\"Claude Code can be used with your Claude subscription or billed based on API usage through your Console account.\"","chinese":"\"Claude Code 可以关联您的 Claude 订阅使用，也可以通过 Console 账户按 API 使用量计费。\""},
        {"original":"\"Claude.ai Subscription\"","chinese":"\"Claude.ai 订阅\""},
        {"original":"\"Anthropic Console\"","chinese":"\"Anthropic 控制台\""},
        {"original":"\"Bedrock, Foundry, or Vertex\"","chinese":"\"Bedrock、Foundry 或 Vertex\""},
        {"original":"\"Instructions on how to use API keys or third-party providers.\"","chinese":"\"关于如何使用 API 密钥或第三方服务商的说明。\""},
        {"original":"\"Run \",(.+?),\" in terminal\"","chinese":"\"在终端中运行 \", $1, \"\"","regex":true,"flags":"g"},
        {"original":"\"Marketplaces\"","chinese":"\"市场\""},
        {"original":"\"Manage Plugins\"","chinese":"\"管理插件\""},
        {"original":"\"Refresh marketplace\"","chinese":"\"刷新市场\""},
        {"original":"\"Remove marketplace\"","chinese":"\"移除市场\""},
        {"original":"\"Install\"","chinese":"\"安装\""},
        {"original":"\"Installed\"","chinese":"\"已安装\""},
        {"original":"\"No plugins available. Add a marketplace to discover plugins.\"","chinese":"\"没有可用的插件。请添加市场以发现更多插件。\""},
        {"original":"\"Disable plugin (stays installed but will not load)\"","chinese":"\"禁用插件（仍会安装但不会加载）\""},
        {"original":"\"Uninstall and remove plugin\"","chinese":"\"卸载并移除插件\""},
        {"original":"\"Available\"","chinese":"\"可用\""},
        {"original":"\"Official Claude Code marketplace\"","chinese":"\"官方 Claude Code 市场\""},
        {"original":"\"Available in all your projects\"","chinese":"\"在所有项目中可用\""},
        {"original":"\"Install for you\"","chinese":"\"为您安装\""},
        {"original":"\"Install for this project\"","chinese":"\"为当前项目安装\""},
        {"original":"\"Shared with all collaborators\"","chinese":"\"与所有协作者共享\""},
        {"original":"\"Install locally\"","chinese":"\"在本地安装\""},
        {"original":"\"Only for you, only in this repo\"","chinese":"\"仅为您，仅在当前仓库中\""},
        {"original":"\"Cancel\"","chinese":"\"取消\""},
        {"original":"\"Close dialog\"","chinese":"\"关闭对话框\""},
        {"original":"\"Restart Claude to apply plugin changes\"","chinese":"\"重启 Claude 以应用插件更改\""},
        {"original":"\"Restart\"","chinese":"\"重启\""},
        {"original":"\"Fork and rewind\"","chinese":"\"复刻并回滚\""},
        {"original":"\"Rewind code\"","chinese":"\"回滚代码\""},
        {"original":"\"Continue\"","chinese":"\"继续\""},
        {"original":"\"Rewind\"","chinese":"\"回滚\""},
        {"original":"\"Code rewind successful\"","chinese":"\"回滚代码成功\""},
        {"original":"\"Message actions\"","chinese":"\"消息操作\""},
        {"original":"\"Select a model\"","chinese":"\"请选择一个模型\""},
        {"original":"\"No models available\"","chinese":"\"没有可用模型\""},
        {"original":"\"Account\"","chinese":"\"账户\""},
        {"original":"\"Email\"","chinese":"\"邮箱\""},
        {"original":"\"Organization\"","chinese":"\"组织\""},
        {"original":"\"Plan\"","chinese":"\"计划\""},
        {"original":"\"Usage\"","chinese":"\"使用情况\""},
        {"original":"\"Session (5hr)\"","chinese":"\"会话（5 小时）\""},
        {"original":"\"Weekly (7 day)\"","chinese":"\"每周（7 天）\""},
        {"original":"\"Weekly Sonnet\"","chinese":"\"每周 Sonnet 模型\""},
        {"original":"\"Update Todos\"","chinese":"\"更新待办事项\""},
        {"original":"\"Write\"","chinese":"\"写入\""},
        {"original":"\"Read\"","chinese":"\"读取\""},
        {"original":"\"Details\"","chinese":"\"详情\""},
        {"original":"\"Grep\"","chinese":"\"文本正则搜索\""},
        {"original":"\"Search\"","chinese":"\"搜索\""},
        {"original":"\"TodoWrite\"","chinese":"\"待办写入\""},
        {"original":"\"Glob\"","chinese":"\"文件路径匹配\""},
        {"original":"\"ReadCoalesced\"","chinese":"\"合并读取\""},
        {"original":"\"What to do first? Ask about this codebase or we can start writing code.\"","chinese":"\"接下来做什么？您可以先询问关于此代码库的问题，或者我们直接开始编写代码。\""},
        {"original":"\"No files found\"","chinese":"\"未找到文件\""},
        {"original":"\"this project (just you)\"","chinese":"\"此项目（仅限你）\""},
        {"original":"\"all projects\"","chinese":"\"所有项目\""},
        {"original":"\"this project (shared)\"","chinese":"\"此项目（共享）\""},
        {"original":"\"this session\"","chinese":"\"此会话\""},
        {"original":"\"Saves to .claude/settings.local.json (gitignored)\"","chinese":"\"保存到 .claude/settings.local.json（git 忽略）\""},
        {"original":"\"Saves to ~/.claude/settings.json\"","chinese":"\"保存到 ~/.claude/settings.json\""},
        {"original":"\"Saves to .claude/settings.json (shared with team)\"","chinese":"\"保存到 .claude/settings.json（共享团队）\""},
        {"original":"\"Only for this session (not saved)\"","chinese":"\"仅对这个会话（未保存）\""},
        {"original":"\"Tell Claude what to do instead\"","chinese":"\"改为告诉 Claude 该做什么\""},
        {"original":"\"Yes, return to normal mode\"","chinese":"\"是的，返回普通模式\""},
        {"original":"\"Esc to cancel\"","chinese":"\"按 Esc 取消\""},
        {"original":"\"Interrupted\"","chinese":"\"已中断\""},
        {"original":"\"Tool interrupted\"","chinese":"\"工具执行已中断\""},
        {"original":"\"Make this edit to\"","chinese":"\"将此编辑应用于\""},
        {"original":"\"Yes\"","chinese":"\"是的\""},
        {"original":"\"No\"","chinese":"\"不\""},
        {"original":"\"No, keep planning\"","chinese":"\"不，继续规划\""},
        {"original":"\"Yes, and manually approve edits\"","chinese":"\"是的，手动审核编辑\""},
        {"original":"\"Yes, and don't ask again\"","chinese":"\"是的，不再询问\""},
        {"original":"\"No sessions found\"","chinese":"\"未找到会话记录\""},
        {"original":"\"Do you want to proceed with \"","chinese":"\"是否继续执行 \""},
        {"original":"\"Effort\"","chinese":"\"思考强度\""},
        {"original":"\" to switch\"","chinese":"\" 切换\""},
        {"original":"\"Session history\"","chinese":"\"会话历史\""},
        {"original":"\"Attach files from your computer\"","chinese":"\"从电脑上传文件\""},
        {"original":"\"Toggle extended thinking mode\"","chinese":"\"切换深度思考模式\""},
        {"original":"\"Set how hard the model tries\"","chinese":"\"设置模型的思考强度\""},
        {"original":"\"Change the AI model\"","chinese":"\"更改 AI 模型\""},
        {"original":"\"Reference a project file with @mention\"","chinese":"\"通过 @ 引用项目文件\""},
        {"original":"\"Restore code and conversation to an earlier point\"","chinese":"\"将代码与会话恢复至历史节点\""},
        {"original":"\"Change response formatting style\"","chinese":"\"更改回复的格式化风格\""},
        {"original":"\"MCP servers\"","chinese":"\"MCP 服务端\""},
        {"original":"\"Configure Model Context Protocol servers\"","chinese":"\"配置 MCP (模型上下文协议) 服务端\""},
        {"original":"\"Install, enable, or disable plugins\"","chinese":"\"安装、启用或禁用插件\""},
        {"original":"\"Accomplishing\"","chinese":"\"正在达成任务\""},
        {"original":"\"Actioning\"","chinese":"\"正在执行操作\""},
        {"original":"\"Actualizing\"","chinese":"\"正在实现想法\""},
        {"original":"\"Baking\"","chinese":"\"正在烘焙\""},
        {"original":"\"Booping\"","chinese":"\"正在轻戳\""},
        {"original":"\"Brewing\"","chinese":"\"正在筹备\""},
        {"original":"\"Calculating\"","chinese":"\"正在计算\""},
        {"original":"\"Cerebrating\"","chinese":"\"正在全力思考\""},
        {"original":"\"Churning\"","chinese":"\"正在高速运转\""},
        {"original":"\"Clauding\"","chinese":"\"Claude 思考中\""},
        {"original":"\"Coalescing\"","chinese":"\"正在聚合信息\""},
        {"original":"\"Cogitating\"","chinese":"\"正在沉思\""},
        {"original":"\"Computing\"","chinese":"\"正在计算\""},
        {"original":"\"Combobulating\"","chinese":"\"正在梳理逻辑\""},
        {"original":"\"Considering\"","chinese":"\"正在权衡\""},
        {"original":"\"Contemplating\"","chinese":"\"正在深思\""},
        {"original":"\"Cooking\"","chinese":"\"正在烹制\""},
        {"original":"\"Crafting\"","chinese":"\"正在精雕细琢\""},
        {"original":"\"Creating\"","chinese":"\"正在创作\""},
        {"original":"\"Crunching\"","chinese":"\"正在啃数据\""},
        {"original":"\"Deciphering\"","chinese":"\"正在破译逻辑\""},
        {"original":"\"Deliberating\"","chinese":"\"正在深思熟虑\""},
        {"original":"\"Determining\"","chinese":"\"正在判定\""},
        {"original":"\"Discombobulating\"","chinese":"\"正在搅乱思路\""},
        {"original":"\"Doing\"","chinese":"\"正在处理\""},
        {"original":"\"Effecting\"","chinese":"\"正在落实\""},
        {"original":"\"Elucidating\"","chinese":"\"正在理清思路\""},
        {"original":"\"Enchanting\"","chinese":"\"正在施展魔法\""},
        {"original":"\"Envisioning\"","chinese":"\"正在构想\""},
        {"original":"\"Finagling\"","chinese":"\"正在寻找对策\""},
        {"original":"\"Flibbertigibbeting\"","chinese":"\"正在飞速运转\""},
        {"original":"\"Forming\"","chinese":"\"正在塑造结果\""},
        {"original":"\"Frolicking\"","chinese":"\"正在欢快跳跃\""},
        {"original":"\"Generating\"","chinese":"\"正在生成\""},
        {"original":"\"Germinating\"","chinese":"\"正在萌芽\""},
        {"original":"\"Hatching\"","chinese":"\"正在孵化\""},
        {"original":"\"Herding\"","chinese":"\"正在整理思路\""},
        {"original":"\"Honking\"","chinese":"\"正在鸣笛\""},
        {"original":"\"Ideating\"","chinese":"\"正在构思\""},
        {"original":"\"Imagining\"","chinese":"\"正在联想\""},
        {"original":"\"Incubating\"","chinese":"\"正在孵化方案\""},
        {"original":"\"Inferring\"","chinese":"\"正在逻辑推理\""},
        {"original":"\"Manifesting\"","chinese":"\"正在具体化\""},
        {"original":"\"Marinating\"","chinese":"\"正在腌制入味\""},
        {"original":"\"Meandering\"","chinese":"\"正在漫游探索\""},
        {"original":"\"Moseying\"","chinese":"\"正在悠闲思考\""},
        {"original":"\"Mulling\"","chinese":"\"正在反复思索\""},
        {"original":"\"Mustering\"","chinese":"\"正在集结\""},
        {"original":"\"Noodling\"","chinese":"\"正在反复琢磨\""},
        {"original":"\"Percolating\"","chinese":"\"正在渗透\""},
        {"original":"\"Perusing\"","chinese":"\"正在研读\""},
        {"original":"\"Pontificating\"","chinese":"\"正在构建逻辑\""},
        {"original":"\"Pondering\"","chinese":"\"正在思忖\""},
        {"original":"\"Processing\"","chinese":"\"正在处理\""},
        {"original":"\"Puttering\"","chinese":"\"正在细致打理\""},
        {"original":"\"Puzzling\"","chinese":"\"正在解开谜团\""},
        {"original":"\"Reticulating\"","chinese":"\"正在网格化\""},
        {"original":"\"Ruminating\"","chinese":"\"正在反复咀嚼\""},
        {"original":"\"Schlepping\"","chinese":"\"正在费力搬运\""},
        {"original":"\"Shimmying\"","chinese":"\"正在灵活调整\""},
        {"original":"\"Simmering\"","chinese":"\"正在慢炖\""},
        {"original":"\"Smooshing\"","chinese":"\"正在整合信息\""},
        {"original":"\"Spelunking\"","chinese":"\"正在深入探寻\""},
        {"original":"\"Spinning\"","chinese":"\"正在旋转\""},
        {"original":"\"Stewing\"","chinese":"\"正在苦思冥想\""},
        {"original":"\"Sussing\"","chinese":"\"正在摸清门路\""},
        {"original":"\"Synthesizing\"","chinese":"\"正在综合汇总\""},
        {"original":"\"Tinkering\"","chinese":"\"正在反复调试\""},
        {"original":"\"Transmuting\"","chinese":"\"正在转换逻辑\""},
        {"original":"\"Unfurling\"","chinese":"\"思路正在展开\""},
        {"original":"\"Vibing\"","chinese":"\"正在同步灵感\""},
        {"original":"\"Wandering\"","chinese":"\"正在逻辑漫游\""},
        {"original":"\"Whirring\"","chinese":"\"大脑飞速运转\""},
        {"original":"\"Wibbling\"","chinese":"\"正在纠结逻辑\""},
        {"original":"\"Working\"","chinese":"\"正在工作\""},
        {"original":"\"Wrangling\"","chinese":"\"正在处理逻辑\""},
        {"original":"\"Other\"","chinese":"\"其他\""},
        {"original":"\"Submit answers\"","chinese":"\"提交答案\""},
        {"original":"\"Accept this plan?\"","chinese":"\"是否接受此计划？\""},
        {"original":"\"Auto mode\"","chinese":"\"自动模式\""},
        {"original":"\"Auto mode is enabled\"","chinese":"\"已启用自动模式\""},
        {"original":"\"Auto mode lets Claude handle permission prompts automatically. Claude checks each tool call for risky actions and prompt injection before executing, runs the ones it assesses as lower-risk, and blocks the rest.\"","chinese":"\"自动模式让 Claude 自动处理权限提示。Claude 会在执行前检查每个工具调用是否存在风险操作和提示注入，执行低风险的调用，并阻止其余调用。\""},
        {"original":"\"Fast mode enabled\"","chinese":"\"已启用快速模式\""},
        {"original":"\"Fast mode cooling down\"","chinese":"\"快速模式冷却中\""},
        {"original":"\"Plan Mode\"","chinese":"\"计划模式\""},
        {"original":"\"Auto\"","chinese":"\"自动模式\""},
        {"original":"\"Manual\"","chinese":"\"手动模式\""},
        {"original":"\"Max\"","chinese":"\"最大\"","regex":true,"flags":"gi"},
        {"original":"\"medium\"","chinese":"\"中等\"","regex":true,"flags":"gi"},
        {"original":"\"low\"","chinese":"\"低\"","regex":true,"flags":"gi"},
        {"original":"\"high\"","chinese":"\"高\"","regex":true,"flags":"gi"},
        {"original":"\"Extra high\"","chinese":"\"极高\"","regex":true,"flags":"gi"},
        {"original":"\"Click to cycle effort level\"","chinese":"\"点击切换思考强度\""},
        {"original":"\"Click or drag to set effort level\"","chinese":"\"点击或拖动以设置思考强度\""},
        {"original":"\"Allow glob search in\"","chinese":"\"允许在以下位置进行 glob 搜索\""},
        {"original":"\"Allow grep in\"","chinese":"\"允许在以下位置进行 grep 搜索\""},
        {"original":"\"Allow network connection to this host?\"","chinese":"\"是否允许连接到此主机？\""},
        {"original":"\"Allow reading from\"","chinese":"\"允许读取\""},
        {"original":"\"Allow searching for this query?\"","chinese":"\"是否允许此搜索查询？\""},
        {"original":"\"Allow searching in\"","chinese":"\"允许在以下位置搜索\""},
        {"original":"\"Allow this glob command\"","chinese":"\"允许此 glob 命令\""},
        {"original":"\"Allow this grep command\"","chinese":"\"允许此 grep 命令\""},
        {"original":"\"Allow this search\"","chinese":"\"允许此搜索\""},
        {"original":"\"Allow write to\"","chinese":"\"允许写入\""},
        {"original":"\"Welcome to Claude Code\"","chinese":"\"欢迎使用 Claude Code\""},
        {"original":"\"Switch models when a message is flagged\"","chinese":"\"当消息被标记时切换模型\""},
        {"original":"\"Skills\"","chinese":"\"技能\""},
        {"original":"\"Subagents\"","chinese":"\"子代理\""},
        {"original":"\"Diagnostics\"","chinese":"\"诊断\""},
        {"original":"\"Toggle fast mode\"","chinese":"\"切换快速模式\""},
        {"original":"\"API Key\"","chinese":"\"API 密钥\""},
        {"original":"\"Day\"","chinese":"\"天\""},
        {"original":"\"Week\"","chinese":"\"周\""},
        {"original":"\"Usage window\"","chinese":"\"使用时段\""},
        {"original":"\"Manage usage on claude.ai\"","chinese":"\"在 claude.ai 上管理用量\""},
        {"original":"\"Context usage\"","chinese":"\"上下文用量\""},
        {"original":"\"Memory files\"","chinese":"\"记忆文件\""},
        {"original":"\"Compacting\"","chinese":"\"正在压缩\""},
        {"original":"\"Session paused\"","chinese":"\"会话已暂停\""},
        {"original":"\"Learn more about MCP\"","chinese":"\"了解更多关于 MCP 的信息\""},
        {"original":"\"Not Specified\"","chinese":"\"未指定\""},
        {"original":"\"Authenticate\"","chinese":"\"认证\""},
        {"original":"\"Authenticated successfully\"","chinese":"\"认证成功\""},
        {"original":"\"Authentication failed\"","chinese":"\"认证失败\""},
        {"original":"\"Clear authentication\"","chinese":"\"清除认证\""},
        {"original":"\"Check connection\"","chinese":"\"检查连接\""},
        {"original":"\"Reconnect\"","chinese":"\"重新连接\""},
        {"original":"\"Disable\"","chinese":"\"禁用\""},
        {"original":"\"Disabled\"","chinese":"\"已禁用\""},
        {"original":"\"Enable\"","chinese":"\"启用\""},
        {"original":"\"Needs Auth\"","chinese":"\"需要认证\""},
        {"original":"\"Connected\"","chinese":"\"已连接\""},
        {"original":"\"Failed\"","chinese":"\"失败\""},
        {"original":"\"Not connected\"","chinese":"\"未连接\""},
        {"original":"\"Open worktree\"","chinese":"\"打开工作树（Worktree）\""},
        {"original":"\"This session is in worktree\"","chinese":"\"此会话位于工作树（Worktree）中\""},
        {"original":"\"Switch branch & continue\"","chinese":"\"切换分支（Branch）并继续\""},
        {"original":"\"Continue without switching branch\"","chinese":"\"不切换分支（Branch）继续\""},
        {"original":"\"Branch switch failed\"","chinese":"\"分支（Branch）切换失败\""},
        {"original":"\"This session was started on a different branch. Switch to continue with the original context.\"","chinese":"\"此会话在不同的分支（Branch）上启动。切换以继续使用原始上下文。\""},
        {"original":"\"Voice dictation\"","chinese":"\"语音听写\""},
        {"original":"\"Tap or hold to record\"","chinese":"\"点击或长按以录音\""},
        {"original":"\"Stop recording\"","chinese":"\"停止录音\""},
        {"original":"\"Browser connected\"","chinese":"\"浏览器已连接\""},
        {"original":"\"Disconnect browser\"","chinese":"\"断开浏览器\""},
        {"original":"\"Browse the web\"","chinese":"\"浏览网页\""},
        {"original":"\"How is Claude doing this session?\"","chinese":"\"Claude 在本次会话中表现如何？\""},
        {"original":"\"Thanks for the feedback!\"","chinese":"\"感谢您的反馈！\""},
        {"original":"\"Send feedback and keep planning\"","chinese":"\"发送反馈并继续规划\""},
        {"original":"\"Dismiss survey\"","chinese":"\"关闭调查\""},
        {"original":"\"% of usage\"","chinese":"\"使用百分比\""},
        {"original":"\"Skills, subagents, plugins, and MCP servers\"","chinese":"\"技能、子代理、插件和 MCP 服务器\""},
        {"original":"\"for a limited time\"","chinese":"\"限时\""},
        {"original":"\"Click to compact now.\"","chinese":"\"点击立即压缩。\""},
        {"original":"\"No sessions yet\"","chinese":"\"暂无会话\""},
        {"original":"\"Rename session\"","chinese":"\"重命名会话\""},
        {"original":"\"Upload a file to include in your message\"","chinese":"\"上传文件以添加到您的消息中\""},
        {"original":"\"Mention file from this project\"","chinese":"\"引用此项目中的文件\""},
        {"original":"\"Clear session\"","chinese":"\"清空会话\""},
        {"original":"\"Start a new session\"","chinese":"\"开始新会话\""},
        {"original":"\"Bookmarks\"","chinese":"\"书签\""},
        {"original":"\"Show your bookmarked responses beside the session\"","chinese":"\"在会话旁显示您收藏的回复\""},
        {"original":"\"Resize bookmarks panel\"","chinese":"\"调整书签面板大小\""},
        {"original":"\"Export session\"","chinese":"\"导出会话\""},
        {"original":"\"Copy the session as plain text or save it to a file\"","chinese":"\"将会话复制为纯文本或保存为文件\""},
        {"original":"\"Switch model\"","chinese":"\"切换模型\""},
        {"original":"\"Ultracode\"","chinese":"\"极致编码（Ultracode）\""},
        {"original":"\"Run dynamic workflows on every task (this session only)\"","chinese":"\"为每项任务运行动态工作流（仅限当前会话）\""},
        {"original":"\"When safeguards flag a message, automatically switch to a different model to keep chatting. When off, your session will pause instead.\"","chinese":"\"当安全防护机制标记某条消息时，自动切换至其他模型以继续对话。关闭时，您的会话将会暂停。\""},
        {"original":"\"Account & usage\"","chinese":"\"账户与用量\""},
        {"original":"\"View account info and usage\"","chinese":"\"查看账户信息与用量\""},
        {"original":"\"View and edit hooks\"","chinese":"\"查看和编辑钩子 (Hooks)\""},
        {"original":"\"View and edit permission rules\"","chinese":"\"查看和编辑权限规则\""},
        {"original":"\"Status\"","chinese":"\"状态\""},
        {"original":"\"Version, session, account, model and server details\"","chinese":"\"版本、会话、账户、模型及服务端详情\""},
        {"original":"\"Sandbox\"","chinese":"\"沙盒\""},
        {"original":"\"View and change how commands are sandboxed\"","chinese":"\"查看和更改命令的沙盒隔离方式\""},
        {"original":"\"Slash commands\"","chinese":"\"斜杠命令\""},
        {"original":"\"Browse slash commands\"","chinese":"\"浏览斜杠命令\""},
        {"original":"\"View and manage what Claude remembers about this project\"","chinese":"\"查看和管理 Claude 关于此项目的记忆内容\""},
        {"original":"\"Instructions\"","chinese":"\"指令\""},
        {"original":"\"Edit CLAUDE.md files\"","chinese":"\"编辑 CLAUDE.md 文件\""},
        {"original":"\"Claude Design\"","chinese":"\"Claude 设计\""},
        {"original":"\"Authorize design-system access with your claude.ai account\"","chinese":"\"使用您的 claude.ai 账户授权访问设计系统\""},
        {"original":"\"Sign in to Claude with another account\"","chinese":"\"使用其他账户登录 Claude\""},
        {"original":"\"Sign out\"","chinese":"\"退出登录\""},
        {"original":"\"Sign out of Claude on this computer\"","chinese":"\"在此电脑上退出登录 Claude\""},
        {"original":"\"Sign in to Cloud gateway\"","chinese":"\"登录云端网关\""},
        {"original":"\"Sign in to the gateway in your settings\"","chinese":"\"在您的设置中登录网关\""},
        {"original":"\"General config\"","chinese":"\"通用配置\""},
        {"original":"\"Attach file\"","chinese":"\"附加文件\""},
        {"original":"\"Mention file\"","chinese":"\"引用文件\""},
        {"original":"\"Add files or folders to your message\"","chinese":"\"将文件或文件夹添加到您的消息中\""},
        {"original":"\"Auto-memory\"","chinese":"\"自动记忆\""},
        {"original":"\" to close\"","chinese":"\" 关闭\""},
        {"original":"\"to close\"","chinese":"\"关闭\""},
        {"original":"\"Bad\"","chinese":"\"差\"","context":"prop:label"},
        {"original":"\"View\"","chinese":"\"查看\"","context":"prop:showNotification"},
        {"original":"\"Tool\"","chinese":"\"工具\"","context":"prop:label"},
        {"original":"\"Fine\"","chinese":"\"良好\"","context":"prop:label"},
        {"original":"\"Good\"","chinese":"\"好\"","context":"prop:label"},
        {"original":"\"Table\"","chinese":"\"表格\"","context":"prop:aria-label"},
        {"original":"\"[Image]\"","chinese":"\"[图片]\"","context":"prop:children"},
        {"original":"\"Compact\"","chinese":"\"压缩\"","context":"prop:children"},
        {"original":"\"Default\"","chinese":"\"默认\"","context":"prop:label"},
        {"original":"\"Save to\"","chinese":"\"保存到\"","context":"prop:label"},
        {"original":"\"Show it\"","chinese":"\"显示\"","context":"prop:label"},
        {"original":"\"MCP tool\"","chinese":"\"MCP 工具\"","context":"prop:label"},
        {"original":"\"Add hook\"","chinese":"\"添加钩子\"","context":"prop:children"},
        {"original":"\"Sessions\"","chinese":"\"会话\"","context":"prop:aria-label"},
        {"original":"\"Exit code\"","chinese":"\"退出码\"","context":"prop:label"},
        {"original":"\"Open diff\"","chinese":"\"打开 diff\"","context":"prop:children"},
        {"original":"\"Agent map\"","chinese":"\"智能体地图\"","context":"prop:title"},
        {"original":"\"Show logs\"","chinese":"\"显示日志\"","context":"prop:children"},
        {"original":"\"Uninstall\"","chinese":"\"卸载\"","context":"prop:label"},
        {"original":"\"Cancelled.\"","chinese":"\"已取消。\"","context":"prop:children"},
        {"original":"\"MCP server\"","chinese":"\"MCP 服务器\"","context":"prop:label"},
        {"original":"\"Copy error\"","chinese":"\"复制错误\"","context":"prop:label"},
        {"original":"\"No sandbox\"","chinese":"\"无沙盒\"","context":"prop:label"},
        {"original":"\"Stop (Esc)\"","chinese":"\"停止 (Esc)\"","context":"prop:title"},
        {"original":"\"Browser tab\"","chinese":"\"浏览器标签页\"","context":"prop:label"},
        {"original":"\"Description\"","chinese":"\"描述\"","context":"prop:label"},
        {"original":"\"Show source\"","chinese":"\"显示源码\"","context":"prop:children"},
        {"original":"\"Error output\"","chinese":"\"错误输出\"","context":"prop:label"},
        {"original":"\"Copy message\"","chinese":"\"复制消息\"","context":"prop:label"},
        {"original":"\"Plugin panes\"","chinese":"\"插件面板\"","context":"prop:aria-label"},
        {"original":"\"Save to file\"","chinese":"\"保存到文件\"","context":"prop:label"},
        {"original":"\"Refresh list\"","chinese":"\"刷新列表\"","context":"prop:label"},
        {"original":"\"Turn both on\"","chinese":"\"全部开启\"","context":"prop:label"},
        {"original":"\"Show diagram\"","chinese":"\"显示图表\"","context":"prop:children"},
        {"original":"\"Add to group\"","chinese":"\"添加到分组\"","context":"prop:label"},
        {"original":"\"Mark as read\"","chinese":"\"标为已读\"","context":"prop:label"},
        {"original":"\"Rename group\"","chinese":"\"重命名分组\"","context":"prop:label"},
        {"original":"\"Delete group\"","chinese":"\"删除分组\"","context":"prop:label"},
        {"original":"\"Image blocked\"","chinese":"\"图片已屏蔽\"","context":"prop:aria-label"},
        {"original":"\"Plugin button\"","chinese":"\"插件按钮\"","context":"prop:aria-label"},
        {"original":"\"Copy response\"","chinese":"\"复制回复\"","context":"prop:label"},
        {"original":"\"Side question\"","chinese":"\"侧边提问\"","context":"prop:title"},
        {"original":"\"HTTP (remote)\"","chinese":"\"HTTP（远程）\"","context":"prop:label"},
        {"original":"\"Enable plugin\"","chinese":"\"启用插件\"","context":"prop:title"},
        {"original":"\"Turn both off\"","chinese":"\"全部关闭\"","context":"prop:label"},
        {"original":"\"Selected text\"","chinese":"\"选中的文本\"","context":"prop:aria-label"},
        {"original":"\"Switch branch\"","chinese":"\"切换分支\"","context":"prop:aria-label"},
        {"original":"\"Open in editor\"","chinese":"\"在编辑器中打开\"","context":"prop:children"},
        {"original":"\"Remote Control\"","chinese":"\"远程控制\"","context":"prop:aria-label"},
        {"original":"\"Disable for me\"","chinese":"\"仅对我停用\"","context":"prop:label"},
        {"original":"\"Jump to bottom\"","chinese":"\"跳到底部\"","context":"prop:title"},
        {"original":"\"Restart Claude\"","chinese":"\"重启 Claude\"","context":"prop:showNotification"},
        {"original":"\"Command output\"","chinese":"\"命令输出\"","context":"prop:aria-label"},
        {"original":"\"Resume session\"","chinese":"\"恢复会话\"","context":"prop:label"},
        {"original":"\"Mark as unread\"","chinese":"\"标为未读\"","context":"prop:label"},
        {"original":"\"Command message\"","chinese":"\"命令消息\"","context":"prop:label"},
        {"original":"\"another session\"","chinese":"\"另一个会话\"","context":"prop:showNotification"},
        {"original":"\"Unattended runs\"","chinese":"\"无人值守运行\"","context":"prop:label"},
        {"original":"\"Sandboxed setup\"","chinese":"\"沙盒内设置\"","context":"prop:label"},
        {"original":"\"Archive session\"","chinese":"\"归档会话\"","context":"prop:label"},
        {"original":"\"Command contents\"","chinese":"\"命令内容\"","context":"prop:label"},
        {"original":"\"Model (optional)\"","chinese":"\"模型（可选）\"","context":"prop:label"},
        {"original":"\"Permission rules\"","chinese":"\"权限规则\"","context":"prop:title"},
        {"original":"\"Sandbox commands\"","chinese":"\"沙盒运行命令\"","context":"prop:label"},
        {"original":"\"Learn Claude Code\"","chinese":"\"学习 Claude Code\"","context":"prop:aria-label"},
        {"original":"\"Claude is working\"","chinese":"\"Claude 正在工作中\"","context":"prop:children"},
        {"original":"\"Copy to clipboard\"","chinese":"\"复制到剪贴板\"","context":"prop:label"},
        {"original":"\"Account and usage\"","chinese":"\"账户与用量\"","context":"prop:title"},
        {"original":"\"Switch to session\"","chinese":"\"切换到会话\"","context":"prop:label"},
        {"original":"\"Remove from group\"","chinese":"\"从分组中移除\"","context":"prop:label"},
        {"original":"\"Unarchive session\"","chinese":"\"取消归档会话\"","context":"prop:label"},
        {"original":"\"Claude is thinking\"","chinese":"\"Claude 正在思考\"","context":"prop:children"},
        {"original":"\"Open settings file\"","chinese":"\"打开设置文件\"","context":"prop:label"},
        {"original":"\"Turn on and update\"","chinese":"\"开启并更新\"","context":"prop:label"},
        {"original":"\"Where this is saved\"","chinese":"\"保存位置\"","context":"prop:aria-label"},
        {"original":"\"Run auto mode setup\"","chinese":"\"运行自动模式设置\"","context":"prop:label"},
        {"original":"\"Switch to auto mode\"","chinese":"\"切换到自动模式\"","context":"prop:label"},
        {"original":"\"Switch to plan mode\"","chinese":"\"切换到计划模式\"","context":"prop:label"},
        {"original":"\"Runs a shell command\"","chinese":"\"运行 shell 命令\"","context":"prop:description"},
        {"original":"\"SSE (remote, legacy)\"","chinese":"\"SSE（远程，旧版）\"","context":"prop:label"},
        {"original":"\"Build a custom style\"","chinese":"\"构建自定义样式\"","context":"prop:title"},
        {"original":"\"Disable for everyone\"","chinese":"\"对所有人停用\"","context":"prop:label"},
        {"original":"\"No questions provided\"","chinese":"\"未提供问题\"","context":"prop:children"},
        {"original":"\"List available skills\"","chinese":"\"列出可用技能\"","context":"prop:description"},
        {"original":"\"Local command (stdio)\"","chinese":"\"本地命令 (stdio)\"","context":"prop:label"},
        {"original":"\"Add a note (optional)\"","chinese":"\"添加备注（可选）\"","context":"prop:placeholder"},
        {"original":"\"Auto mode is too slow\"","chinese":"\"自动模式太慢\"","context":"prop:label"},
        {"original":"\"Switch to manual mode\"","chinese":"\"切换到手动模式\"","context":"prop:label"},
        {"original":"\"Refresh and try again\"","chinese":"\"刷新后重试\"","context":"prop:label"},
        {"original":"\"Add marketplace again\"","chinese":"\"重新添加市场源\"","context":"prop:label"},
        {"original":"\"Run command and update\"","chinese":"\"运行命令并更新\"","context":"prop:label"},
        {"original":"\"Uninstall for everyone\"","chinese":"\"对所有人卸载\"","context":"prop:label"},
        {"original":"\"Open diagram in editor\"","chinese":"\"在编辑器中打开图表\"","context":"prop:title"},
        {"original":"\"View running workflows\"","chinese":"\"查看运行中的工作流\"","context":"prop:description"},
        {"original":"\"New group from session\"","chinese":"\"从会话新建分组\"","context":"prop:label"},
        {"original":"\"Open MCP server details\"","chinese":"\"打开 MCP 服务器详情\"","context":"prop:description"},
        {"original":"\"Run command and install\"","chinese":"\"运行命令并安装\"","context":"prop:label"},
        {"original":"\"It may have saved data.\"","chinese":"\"它可能已保存数据。\"","context":"prop:message"},
        {"original":"\"Uninstall and keep data\"","chinese":"\"卸载并保留数据\"","context":"prop:label"},
        {"original":"\"Remove this marketplace?\"","chinese":"\"移除此市场源？\"","context":"prop:title"},
        {"original":"\"The list was out of date.\"","chinese":"\"列表已过期。\"","context":"prop:message"},
        {"original":"\"Uninstall and delete data\"","chinese":"\"卸载并删除数据\"","context":"prop:label"},
        {"original":"\"Older steps are not shown\"","chinese":"\"不显示更早的步骤\"","context":"prop:children"},
        {"original":"\"Let Claude work on its own\"","chinese":"\"让 Claude 自主工作\"","context":"prop:label"},
        {"original":"\"Check in on bigger changes\"","chinese":"\"在较大变更时进行确认\"","context":"prop:label"},
        {"original":"\"Auto mode blocks safe work\"","chinese":"\"自动模式阻止了安全操作\"","context":"prop:label"},
        {"original":"\"This plugin is turned off.\"","chinese":"\"此插件已关闭。\"","context":"prop:title"},
        {"original":"\"Prompt Claude to write code\"","chinese":"\"提示 Claude 编写代码\"","context":"prop:title"},
        {"original":"\"Choose how much Claude asks\"","chinese":"\"选择 Claude 的询问程度\"","context":"prop:title"},
        {"original":"\"Answer first, then compact.\"","chinese":"\"先回答，再压缩。\"","context":"prop:title"},
        {"original":"\"Connects to a server by URL\"","chinese":"\"通过 URL 连接到服务器\"","context":"prop:description"},
        {"original":"\"The session will be forked.\"","chinese":"\"将复刻此会话。\"","context":"prop:description"},
        {"original":"\"Continue a previous session\"","chinese":"\"继续上一个会话\"","context":"prop:description"},
        {"original":"\"Sign in to your organization\"","chinese":"\"登录到你的组织\"","context":"prop:label"},
        {"original":"\"It's in your Installed list.\"","chinese":"\"它已在你的已安装列表中。\"","context":"prop:message"},
        {"original":"\"No messages to rewind to yet\"","chinese":"\"还没有可回滚的消息\"","context":"prop:children"},
        {"original":"\"Jump to bottom: new messages\"","chinese":"\"跳到底部：有新消息\"","context":"prop:title"},
        {"original":"\"Older messages are not shown\"","chinese":"\"不显示更早的消息\"","context":"prop:children"},
        {"original":"\"Press Enter to open the diff.\"","chinese":"\"按 Enter 打开 diff。\"","context":"prop:description"},
        {"original":"\"Give Claude rules to remember\"","chinese":"\"为 Claude 设置需要记住的规则\"","context":"prop:title"},
        {"original":"\"Posts the hook input to a URL\"","chinese":"\"将钩子输入提交到 URL\"","context":"prop:description"},
        {"original":"\"Input (JSON object, optional)\"","chinese":"\"输入（JSON 对象，可选）\"","context":"prop:label"},
        {"original":"\"Timeout in seconds (optional)\"","chinese":"\"超时秒数（可选）\"","context":"prop:label"},
        {"original":"\"Switch to bypass permissions?\"","chinese":"\"切换到绕过权限验证模式？\"","context":"prop:title"},
        {"original":"\"Runs a command on your machine\"","chinese":"\"在你的机器上运行命令\"","context":"prop:description"},
        {"original":"\"Private to you in this project\"","chinese":"\"在此项目中仅你可见\"","context":"prop:description"},
        {"original":"\"This plugin wasn't uninstalled.\"","chinese":"\"此插件未卸载。\"","context":"prop:title"},
        {"original":"\"Start new session in this group\"","chinese":"\"在此分组中开启新会话\"","context":"prop:label"},
        {"original":"\"Highlight code and ask for edits\"","chinese":"\"选中代码并请求修改\"","context":"prop:title"},
        {"original":"\"Commands run outside the sandbox\"","chinese":"\"命令在沙盒外运行\"","context":"prop:description"},
        {"original":"\"Add browser tabs to your message\"","chinese":"\"将浏览器标签页添加到消息\"","context":"prop:title"},
        {"original":"\"This plugin is still on for you.\"","chinese":"\"此插件对你仍然开启。\"","context":"prop:title"},
        {"original":"\"Use Plan mode for complex changes\"","chinese":"\"复杂变更使用计划模式\"","context":"prop:title"},
        {"original":"\"Asks a model to evaluate a prompt\"","chinese":"\"让模型评估提示词\"","context":"prop:description"},
        {"original":"\"Runs an agent to verify something\"","chinese":"\"运行智能体进行验证\"","context":"prop:description"},
        {"original":"\"Sandbox commands, with auto-allow\"","chinese":"\"沙盒运行命令，自动允许\"","context":"prop:label"},
        {"original":"\"This plugin is already installed.\"","chinese":"\"此插件已安装。\"","context":"prop:title"},
        {"original":"\"Turn on plan mode or view the plan\"","chinese":"\"开启计划模式或查看计划\"","context":"prop:description"},
        {"original":"\"Fix refunds that can pay out twice\"","chinese":"\"修复可能重复赔付的退款\"","context":"prop:title"},
        {"original":"\"Older remote protocol; prefer HTTP\"","chinese":"\"旧版远程协议；建议使用 HTTP\"","context":"prop:description"},
        {"original":"\"You already have this marketplace.\"","chinese":"\"你已添加此市场源。\"","context":"prop:title"},
        {"original":"\"The command has unusual characters.\"","chinese":"\"命令含有异常字符。\"","context":"prop:text"},
        {"original":"\"The conversation will be unchanged.\"","chinese":"\"对话将保持不变。\"","context":"prop:description"},
        {"original":"\"No built-in plugins in this session\"","chinese":"\"此会话中没有内置插件\"","context":"prop:children"},
        {"original":"\"Startup settings (--settings option)\"","chinese":"\"启动设置（--settings 选项）\"","context":"prop:description"},
        {"original":"\"Shared via .mcp.json in this project\"","chinese":"\"通过本项目中的 .mcp.json 共享\"","context":"prop:description"},
        {"original":"\"This marketplace is no longer added.\"","chinese":"\"此市场源已不再添加。\"","context":"prop:title"},
        {"original":"\"Lead every explanation with a diagram\"","chinese":"\"每次解释都先给出图表\"","context":"prop:placeholder"},
        {"original":"\"Switch to auto mode and run its setup\"","chinese":"\"切换到自动模式并运行其设置\"","context":"prop:label"},
        {"original":"\"Set up auto mode for your environment\"","chinese":"\"为你的环境设置自动模式\"","context":"prop:label"},
        {"original":"\"This link's marketplace wasn't added.\"","chinese":"\"未添加此链接的市场源。\"","context":"prop:title"},
        {"original":"\"Continue this session in a copy of it\"","chinese":"\"在副本中继续此会话\"","context":"prop:description"},
        {"original":"\"Toggle fast mode for faster responses\"","chinese":"\"切换快速模式以获得更快回复\"","context":"prop:description"},
        {"original":"\"This plugin can't be uninstalled here.\"","chinese":"\"此插件无法在此处卸载。\"","context":"prop:title"},
        {"original":"\"Older messages and steps are not shown\"","chinese":"\"不显示更早的消息和步骤\"","context":"prop:children"},
        {"original":"\"Calls a tool on a configured MCP server\"","chinese":"\"调用已配置 MCP 服务器上的工具\"","context":"prop:description"},
        {"original":"\"Status message while running (optional)\"","chinese":"\"运行时的状态消息（可选）\"","context":"prop:label"},
        {"original":"\"User settings (~/.claude/settings.json)\"","chinese":"\"用户设置 (~/.claude/settings.json)\"","context":"prop:description"},
        {"original":"\"Type /mcp to add and manage MCP servers.\"","chinese":"\"输入 /mcp 添加和管理 MCP 服务器。\"","context":"prop:text"},
        {"original":"\"Project settings (.claude/settings.json)\"","chinese":"\"项目设置 (.claude/settings.json)\"","context":"prop:description"},
        {"original":"\"The mode shows when Claude Code is ready\"","chinese":"\"Claude Code 就绪后显示该模式\"","context":"prop:description"},
        {"original":"\"This plugin is no longer installed here.\"","chinese":"\"此插件已不再安装于此。\"","context":"prop:title"},
        {"original":"\"This plugin's options couldn't be loaded.\"","chinese":"\"无法加载此插件的选项。\"","context":"prop:title"},
        {"original":"\"Export this session to a file or clipboard\"","chinese":"\"将此会话导出到文件或剪贴板\"","context":"prop:description"},
        {"original":"\"Only when the tool call matches (optional)\"","chinese":"\"仅当工具调用匹配时（可选）\"","context":"prop:label"},
        {"original":"\"Sandbox commands, with regular permissions\"","chinese":"\"沙盒运行命令，使用常规权限\"","context":"prop:label"},
        {"original":"\"Send feedback to Anthropic or report a bug\"","chinese":"\"向 Anthropic 发送反馈或报告 bug\"","context":"prop:description"},
        {"original":"\"Describe something to build, change, or fix\"","chinese":"\"描述要构建、修改或修复的内容\"","context":"prop:placeholder"},
        {"original":"\"Managed settings (set by your organization)\"","chinese":"\"托管设置（由你的组织设定）\"","context":"prop:description"},
        {"original":"\"Local settings (.claude/settings.local.json)\"","chinese":"\"本地设置 (.claude/settings.local.json)\"","context":"prop:description"},
        {"original":"\"This plugin is turned on for your whole team.\"","chinese":"\"此插件已对整个团队开启。\"","context":"prop:title"},
        {"original":"\"View and manage this session's background work\"","chinese":"\"查看和管理此会话的后台任务\"","context":"prop:description"},
        {"original":"\"Disabled: this hook will not run this session.\"","chinese":"\"已停用：此钩子在本会话中不会运行。\"","context":"prop:children"},
        {"original":"\"Opened in the editor. Choose where to save it.\"","chinese":"\"已在编辑器中打开。请选择保存位置。\"","context":"prop:text"},
        {"original":"\"This plugin needs a plugin that is turned off.\"","chinese":"\"此插件依赖的某个插件已关闭。\"","context":"prop:title"},
        {"original":"\"This plugin needs plugins that are turned off.\"","chinese":"\"此插件依赖的多个插件已关闭。\"","context":"prop:title"},
        {"original":"\"You already have a marketplace with this name.\"","chinese":"\"你已拥有同名市场源。\"","context":"prop:title"},
        {"original":"\"Open a new session in a new tab or the sidebar\"","chinese":"\"在新标签页或侧边栏开启新会话\"","context":"prop:description"},
        {"original":"\"Shared via .claude/settings.json in this project\"","chinese":"\"通过本项目中的 .claude/settings.json 共享\"","context":"prop:description"},
        {"original":"\"Auto mode can learn your environment: set it up?\"","chinese":"\"自动模式可以了解你的环境：现在设置吗？\"","context":"prop:title"},
        {"original":"\"This plugin needs a plugin that isn't installed.\"","chinese":"\"此插件依赖的某个插件未安装。\"","context":"prop:title"},
        {"original":"\"This plugin needs plugins that aren't installed.\"","chinese":"\"此插件依赖的多个插件未安装。\"","context":"prop:title"},
        {"original":"\"View and control this session from claude.ai/code\"","chinese":"\"从 claude.ai/code 查看和控制此会话\"","context":"prop:description"},
        {"original":"\"Arguments (JSON array, optional; no shell when set)\"","chinese":"\"参数（JSON 数组，可选；设置后不经过 shell）\"","context":"prop:label"},
        {"original":"\"User reverted all proposed changes in the diff view\"","chinese":"\"用户已在 diff 视图中还原所有建议的修改\"","context":"prop:message"},
        {"original":"\"Ask a quick side question without interrupting Claude\"","chinese":"\"快速提一个侧边问题，不打断 Claude\"","context":"prop:description"},
        {"original":"\"Environment variables allowed in headers (one per line)\"","chinese":"\"允许在请求头中使用的环境变量（每行一个）\"","context":"prop:label"},
        {"original":"\"This plugin was uninstalled, but it's still on for you.\"","chinese":"\"此插件已卸载，但对你仍然开启。\"","context":"prop:title"},
        {"original":"\"Available in all your projects (~/.claude/settings.json)\"","chinese":"\"在所有项目中可用 (~/.claude/settings.json)\"","context":"prop:description"},
        {"original":"\"Your /loop ended. To start it again, send the same /loop.\"","chinese":"\"你的 /loop 已结束。再次发送相同的 /loop 即可重新开始。\"","context":"prop:showNotification"},
        {"original":"\"Your organization manages it. Ask your admin to remove it.\"","chinese":"\"它由你的组织管理。请联系管理员移除。\"","context":"prop:message"},
        {"original":"\"Private to you in this project (.claude/settings.local.json)\"","chinese":"\"在此项目中仅你可见 (.claude/settings.local.json)\"","context":"prop:description"},
        {"original":"\"bash where available, PowerShell on Windows without Git Bash\"","chinese":"\"可用时使用 bash，没有 Git Bash 的 Windows 上使用 PowerShell\"","context":"prop:description"},
        {"original":"\"Show version, account, model, MCP servers, and setup warnings\"","chinese":"\"显示版本、账户、模型、MCP 服务器和设置警告\"","context":"prop:description"},
        {"original":"\"Keep going when this prompt blocks, instead of ending the turn\"","chinese":"\"此提示阻塞时继续执行，而不是结束本轮\"","context":"prop:label"},
        {"original":"\"The default. Works through your task and shows you what changed\"","chinese":"\"默认模式。完成任务并显示所做的修改\"","context":"prop:description"},
        {"original":"\"Copy the last response to clipboard (/copy 2 for the one before)\"","chinese":"\"复制上一条回复到剪贴板（/copy 2 为倒数第二条）\"","context":"prop:description"},
        {"original":"\"Always start in bypass permissions when your settings ask for it\"","chinese":"\"当设置要求时，始终以绕过权限验证模式启动\"","context":"prop:label"},
        {"original":"\"Asks Claude to share its plan and wait on multi-file or risky work\"","chinese":"\"让 Claude 分享计划，并在多文件或有风险的工作前等待确认\"","context":"prop:description"},
        {"original":"\"Commands run inside the sandbox; the usual permission prompts apply\"","chinese":"\"命令在沙盒内运行；照常应用权限提示\"","context":"prop:description"},
        {"original":"\"Your Claude Code settings already list a marketplace with this name.\"","chinese":"\"你的 Claude Code 设置中已有同名市场源。\"","context":"prop:title"},
        {"original":"\"It's installed for another project. Open that project to uninstall it.\"","chinese":"\"它已安装到另一个项目。请打开该项目再卸载。\"","context":"prop:message"},
        {"original":"\"It's built in or loaded from a folder, so there is nothing to uninstall.\"","chinese":"\"它是内置的或从文件夹加载，因此没有可卸载的内容。\"","context":"prop:message"},
        {"original":"\"Started on a computer with Remote Control. Its history may not open here.\"","chinese":"\"此会话在开启了远程控制的电脑上启动。其历史记录可能无法在此打开。\"","context":"prop:title"},
        {"original":"\"Refreshing the marketplace downloads its latest list, then the install continues.\"","chinese":"\"刷新市场源会下载其最新列表，然后继续安装。\"","context":"prop:message"},
        {"original":"\"Refreshing the marketplace downloads its latest list, then the install runs again.\"","chinese":"\"刷新市场源会下载其最新列表，然后重新安装。\"","context":"prop:message"},
        {"original":"\"Only if your administrators manage Claude Code in Anthropic's Enterprise Admin Console.\"","chinese":"\"仅当管理员在 Anthropic 企业管理控制台中管理 Claude Code 时可用。\"","context":"prop:description"},
        {"original":"\"Your organization's managed settings could not be read, so hooks cannot be edited here.\"","chinese":"\"无法读取你组织的托管设置，因此无法在此编辑钩子。\"","context":"prop:children"},
        {"original":"\"Sandboxed commands run without a permission prompt; your ask and deny rules still apply\"","chinese":"\"沙盒内命令无需权限提示即可运行；你的询问和拒绝规则仍然生效\"","context":"prop:description"},
        {"original":"\"Headers (Header-Name: value, one per line; stored values are kept unless you retype them)\"","chinese":"\"请求头（Header-Name: value，每行一个；除非重新输入，已保存的值会保留）\"","context":"prop:label"},
        {"original":"`Claude hasn't seen it. The \"crossSessionInbound\" setting controls which messages are held.`","chinese":"`Claude 尚未看到它。\"crossSessionInbound\" 设置决定哪些消息会被暂扣。`","context":"prop:text"},
        {"original":"\"When explaining code, architecture, or data flow, start with a diagram, then explain in prose.\"","chinese":"\"解释代码、架构或数据流时，先给出图表，再用文字说明。\"","context":"prop:placeholder"},
        {"original":"\"Another installation or your team's settings turn it on, and turning it off just for you didn't work.\"","chinese":"\"另一个安装或你团队的设置开启了它，仅对你停用未生效。\"","context":"prop:message"},
        {"original":"\"It's turned on in .claude/settings.json, which your team shares, so uninstalling your copy would leave it on.\"","chinese":"\"它在团队共享的 .claude/settings.json 中开启，卸载你的副本后仍会保持开启。\"","context":"prop:message"},
        {"original":"\"In Auto mode, Claude runs lower-risk actions without asking. Open the mode menu in the message box to compare modes.\"","chinese":"\"自动模式下，Claude 无需询问即可执行较低风险的操作。打开输入框中的模式菜单比较各模式。\"","context":"prop:description"},
        {"original":"\"We've updated our Consumer Terms and Privacy Policy. You must run claude in the terminal to review the updated terms.\"","chinese":"\"我们更新了消费者条款和隐私政策。你必须在终端中运行 claude 查看更新后的条款。\"","context":"prop:message"},
        {"original":"`Your organization set \"crossSessionInbound\" to \"hold\", so Claude hasn't seen it. Ask your admin to change that setting.`","chinese":"`你的组织将 \"crossSessionInbound\" 设为 \"hold\"，因此 Claude 尚未看到它。请管理员更改该设置。`","context":"prop:text"},
        {"original":"\"Turn it on to update it. Your organization's settings can also block the command it needs, and then it still won't update.\"","chinese":"\"开启它即可更新。你组织的设置也可能阻止其所需命令，届时仍无法更新。\"","context":"prop:message"},
        {"original":"\"We've updated our Consumer Terms and Privacy Policy. To continue, accept them on claude.ai, signed in with the account you use for Claude Code.\"","chinese":"\"我们更新了消费者条款和隐私政策。请使用 Claude Code 账户登录 claude.ai 接受后继续。\"","context":"prop:message"},
        {"original":"\"It's turned on in .claude/settings.json, which your team shares, so uninstalling it removes it for everyone on your team who uses this project.\"","chinese":"\"它在团队共享的 .claude/settings.json 中开启，卸载后将对此项目中所有团队成员移除。\"","context":"prop:message"},
        {"original":"\"Open the mode menu and choose Plan. Shift+Tab in the message box switches modes too. Claude then writes a detailed plan before it edits any code.\"","chinese":"\"打开模式菜单并选择计划模式。输入框中按 Shift+Tab 也可切换模式。Claude 会先写出详细计划再修改代码。\"","context":"prop:description"},
        {"original":"\"That entry gives it a different source, so the link's marketplace wasn't added and the plugin wasn't installed. If you can edit that entry, change it, then open the link again.\"","chinese":"\"该条目指定了不同的来源，因此未添加此链接的市场源，插件也未安装。如果可以编辑该条目，请修改后重新打开链接。\"","context":"prop:message"},
        {"original":"`Your user settings, this project's settings, or --settings has an unrecognized \"crossSessionInbound\" value, so Claude hasn't seen it.\nSet that value to \"accept\", \"hold\", or \"refuse\".`","chinese":"`你的用户设置、项目设置或 --settings 含有无法识别的 \"crossSessionInbound\" 值，因此 Claude 尚未看到它。\n请将该值设为 \"accept\"、\"hold\" 或 \"refuse\"。`","context":"prop:text"},
        {"original":"\"Yours was added from the same address with a sign-in or other settings the link doesn't include, so the link's marketplace wasn't added. Install the plugin from the Plugins tab instead.\"","chinese":"\"你的市场源来自相同地址但包含链接中没有的登录凭据或其他设置，因此未添加此链接的市场源。请改在插件标签页安装该插件。\"","context":"prop:message"},
        {"original":"\"Create a CLAUDE.md file and add permanent instructions for Claude. Every time you prompt Claude, it'll receive these instructions. Include rules for how to interact, coding norms, and details about your project.\"","chinese":"\"创建 CLAUDE.md 文件，为 Claude 添加持久指令。每次提示 Claude 时它都会收到这些指令。可包含交互规则、编码规范和项目细节。\"","context":"prop:description"},
        {"original":"\"The link's marketplace comes from a different source, so it wasn't added and the plugin wasn't installed. If you trust the link's source below more than yours, remove yours on the Marketplaces tab, then open the link again.\"","chinese":"\"此链接的市场源来自不同来源，因此未添加，插件也未安装。如果你更信任下方链接的来源，请在市场源标签页移除你的，然后重新打开链接。\"","context":"prop:message"},
        {"original":"\"Your Claude Process Wrapper setting starts a version of Claude Code that is too old to add a marketplace from a link, so nothing changed and the plugin wasn't installed. Update the Claude Code it starts, then open the link again.\"","chinese":"\"你的 Claude Process Wrapper 设置启动的 Claude Code 版本过旧，无法从链接添加市场源，因此未做任何更改，插件也未安装。请更新它启动的 Claude Code，然后重新打开链接。\"","context":"prop:message"},
        {"original":"\"Nothing changed and the plugin wasn't installed. Files for a marketplace with this name are most likely already in the folder shown below. Remove that marketplace on the Marketplaces tab, or delete the folder if it isn't listed, then open the link again.\"","chinese":"\"未做任何更改，插件也未安装。同名市场源的文件很可能已在下方文件夹中。请在市场源标签页移除该市场源；若未列出，则删除该文件夹，然后重新打开链接。\"","context":"prop:message"},
        {"original":"\"Other text\"","chinese":"\"其他文本\"","context":"neutral"},
        {"original":"\"Cloud gateway\"","chinese":"\"云端网关\"","context":"neutral"},
        {"original":"\"Dismiss warning\"","chinese":"\"忽略警告\"","context":"neutral"},
        {"original":"\"After the notification\"","chinese":"\"通知之后\"","context":"neutral"},
        {"original":"\"You edited this in the diff tab. Choosing Yes applies the version shown there.\"","chinese":"\"你在 diff 标签页中编辑过此处。选择“是”将应用该版本。\"","context":"neutral"},
        {"original":"\"Yes, allow \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"是的，允许 \",$1,$2,$3,$4","regex":true,"flags":"g","context":"prop:children","hits":3,"risk":"high","riskReason":"多占位符(4)"},
        {"original":"`Open ([^,\"'`]{1,60}?)`","chinese":"`打开 $1`","regex":true,"flags":"g","context":"prop:title","hits":2,"risk":"high","riskReason":"复数三元"},
        {"original":"`This plugin isn't in your copy of \"([^,\"'`]{1,60}?)\"\\.`","chinese":"`此插件不在你的这份副本中：\"$1\"。`","regex":true,"flags":"g","context":"prop:title","hits":2,"risk":"high","riskReason":"静态段含介词/连词"},
        {"original":"`Image blocked: ([^,\"'`]{1,60}?)`","chinese":"`图片已屏蔽：$1`","regex":true,"flags":"g","context":"prop:title","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"\"Links outside, to \",([^,\\]\\[]+)","chinese":"\"外部链接，指向 \",$1","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        {"original":"\"Allow \",([^,\\]\\[]+)","chinese":"\"允许 \",$1","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"([^,\\]\\[]+),\" blank lines\"","chinese":"$1,\" 个空行\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"medium","riskReason":"句中占位符"},
        {"original":"`Show ([\\w$][\\w$\\[\\].]*)([^,\"'`]{1,60}?)`","chinese":"`显示 $1$2`","regex":true,"flags":"g","context":"prop:aria-label","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元"},
        {"original":"\"Inserts a \",([^,\\]\\[]+),\" cell\",\" \",([^,\\]\\[]+)","chinese":"\"插入 \",$1,\" 单元格\",\" \",$2","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元"},
        {"original":"\"Deletes cell \",([^,\\]\\[]+)","chinese":"\"删除单元格 \",$1","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"\"Replaces cell \",([^,\\]\\[]+),\" with a \",([^,\\]\\[]+),\" cell\"","chinese":"\"将单元格 \",$1,\" 替换为 \",$2,\" 单元格\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+静态段含介词/连词"},
        {"original":"([^,\\]\\[]+),\" cell \",([^,\\]\\[]+)","chinese":"$1,\" 单元格 \",$2","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元"},
        {"original":"([^,\\]\\[]+),\" Held for your review\\. Run /settings-review in a terminal session to apply it\\.\"","chinese":"$1,\" 已暂扣待你审查。在终端会话中运行 /settings-review 以应用。\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        {"original":"\"Unsupported content type: \",([^,\\]\\[]+)","chinese":"\"不支持的内容类型：\",$1","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"`Collapse ([^,\"'`]{1,60}?)`","chinese":"`折叠 $1`","regex":true,"flags":"g","context":"prop:aria-label","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"([^,\\]\\[]+),\" \",\"could not be parsed, so hooks defined there are not shown and will not run\\.\"","chinese":"$1,\" \",\"无法解析，其中定义的钩子不会显示也不会运行。\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"复数三元+静态段含介词/连词"},
        {"original":"\"Safe mode: hooks from settings files are suspended and will not run this session\",([^,\\]\\[]+),\"; session hooks created by /goal, agents, and skills still run\\. Settings edits save but don't load until safe mode is off\\.\",\" \",([^,\\]\\[]+),\" to re-enable\\.\"","chinese":"\"安全模式：来自设置文件的钩子已暂停，本会话不会运行\",$1,\"；/goal、智能体和技能创建的会话钩子仍会运行。设置修改会保存，但安全模式关闭前不会加载。\",\" \",$2,\" 以重新启用。\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元+静态段含介词/连词"},
        {"original":"\"Bare mode: hooks from settings files, plugins, and managed policies are disabled and will not run this session; session hooks created by /goal, agents, and skills still run\\. \",([^,\\]\\[]+),\" to re-enable\\.\"","chinese":"\"裸模式：来自设置文件、插件和托管策略的钩子已停用，本会话不会运行；/goal、智能体和技能创建的会话钩子仍会运行。 \",$1,\" 以重新启用。\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        {"original":"([^,\\]\\[]+),\" directories\"","chinese":"$1,\" 个目录\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"medium","riskReason":"句中占位符"},
        {"original":"\"Yes, allow access to \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"是的，允许访问 \",$1,$2,$3,$4","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(4)+静态段含介词/连词"},
        {"original":"([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),\" to switch\"","chinese":"$1,$2,$3,\" 以切换\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(3)+复数三元+静态段含介词/连词"},
        {"original":"`Stay in ([^,\"'`]{1,60}?)`","chinese":"`留在 $1`","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        {"original":"`Use bypass permissions ([^,\"'`]{1,60}?)`","chinese":"`以绕过权限验证 $1`","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"\"Remote Control error: \",([^,\\]\\[]+)","chinese":"\"远程控制错误：\",$1","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        {"original":"`Turn all ([^,\"'`]{1,60}?) on`","chinese":"`开启所有 $1`","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        {"original":"`Turn all ([^,\"'`]{1,60}?) off`","chinese":"`关闭所有 $1`","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"medium","riskReason":"句中占位符"},
        {"original":"\"If\"","chinese":"\"如果\"","context":"prop:children"},
        {"original":"\"Now\"","chinese":"\"现在\"","context":"prop:children"},
        {"original":"\"You:\"","chinese":"\"你：\"","context":"prop:children"},
        {"original":"\"Docs\"","chinese":"\"文档\"","context":"prop:children"},
        {"original":"\"Why?\"","chinese":"\"为什么？\"","context":"prop:children"},
        {"original":"\"Flags\"","chinese":"\"标志\"","context":"prop:children"},
        {"original":"\"Up to \"","chinese":"\"最多 \"","context":"prop:children"},
        {"original":"\"(none)\"","chinese":"\"（无）\"","context":"prop:children"},
        {"original":"\"Option\"","chinese":"\"选项\"","context":"prop:children"},
        {"original":"\"Source\"","chinese":"\"来源\"","context":"prop:children"},
        {"original":"\"Reload\"","chinese":"\"重新加载\"","context":"prop:children"},
        {"original":"\"Switch\"","chinese":"\"切换\"","context":"prop:children"},
        {"original":"\"Empties\"","chinese":"\"清空\"","context":"prop:children"},
        {"original":"\"Show me\"","chinese":"\"给我看看\"","context":"prop:children"},
        {"original":"\"Not now\"","chinese":"\"暂不\"","context":"prop:children"},
        {"original":"\"Matcher\"","chinese":"\"匹配器\"","context":"prop:children"},
        {"original":"\"Timeout\"","chinese":"\"超时\"","context":"prop:children"},
        {"original":"\"Deliver\"","chinese":"\"投递\"","context":"prop:children"},
        {"original":"\"Browser\"","chinese":"\"浏览器\"","context":"prop:children"},
        {"original":"\"Setting\"","chinese":"\"设置\"","context":"prop:children"},
        {"original":"\"Exclude\"","chinese":"\"排除\"","context":"prop:children"},
        {"original":"\"Sign-in\"","chinese":"\"登录\"","context":"prop:label"},
        {"original":"\"[Image: \"","chinese":"\"[图片：\"","context":"prop:children"},
        {"original":"\"Reason: \"","chinese":"\"原因：\"","context":"prop:children"},
        {"original":"\"Replaces\"","chinese":"\"替换\"","context":"prop:children"},
        {"original":"\"Feedback\"","chinese":"\"反馈\"","context":"prop:children"},
        {"original":"\"Explored\"","chinese":"\"已探索\"","context":"prop:children"},
        {"original":"\"Category\"","chinese":"\"类别\"","context":"prop:children"},
        {"original":"\"Turn off\"","chinese":"\"关闭\"","context":"prop:children"},
        {"original":"\"Add rule\"","chinese":"\"添加规则\"","context":"prop:children"},
        {"original":"\"Messages\"","chinese":"\"消息\"","context":"prop:aria-label"},
        {"original":"\"Selected\"","chinese":"\"已选中\"","context":"prop:aria-description"},
        {"original":"\"Diff View\"","chinese":"\"Diff 视图\"","context":"prop:children"},
        {"original":"\"Copy Link\"","chinese":"\"复制链接\"","context":"prop:children"},
        {"original":"\"Edit hook\"","chinese":"\"编辑钩子\"","context":"prop:children"},
        {"original":"\"Save hook\"","chinese":"\"保存钩子\"","context":"prop:children"},
        {"original":"\"Browser: \"","chinese":"\"浏览器：\"","context":"prop:children"},
        {"original":"\"Extension\"","chinese":"\"扩展\"","context":"prop:children"},
        {"original":"\"Overrides\"","chinese":"\"覆盖\"","context":"prop:children"},
        {"original":"\"need input\"","chinese":"\"需要输入\"","context":"prop:children"},
        {"original":"\"Stop agent\"","chinese":"\"停止智能体\"","context":"prop:children"},
        {"original":"\"Categories\"","chinese":"\"类别\"","context":"prop:aria-label"},
        {"original":"\"Add server\"","chinese":"\"添加服务器\"","context":"prop:children"},
        {"original":"\"to go back\"","chinese":"\"以返回\"","context":"prop:children"},
        {"original":"\"Authorized\"","chinese":"\"已授权\"","context":"prop:children"},
        {"original":"\"Disconnect\"","chinese":"\"断开连接\"","context":"prop:children"},
        {"original":"\"View usage\"","chinese":"\"查看用量\"","context":"prop:children"},
        {"original":"\"Not loaded\"","chinese":"\"未加载\"","context":"prop:aria-label"},
        {"original":"\"Group name\"","chinese":"\"分组名称\"","context":"prop:aria-label"},
        {"original":"\"git output\"","chinese":"\"git 输出\"","context":"prop:aria-label"},
        {"original":"\"End of text\"","chinese":"\"文本结束\"","context":"prop:label"},
        {"original":"\"Sign-in URL\"","chinese":"\"登录 URL\"","context":"prop:aria-label"},
        {"original":"\"Open folder\"","chinese":"\"打开文件夹\"","context":"prop:label"},
        {"original":"\"Save report\"","chinese":"\"保存报告\"","context":"prop:children"},
        {"original":"\"Copy failed\"","chinese":"\"复制失败\"","context":"prop:children"},
        {"original":"\"Remove rule\"","chinese":"\"移除规则\"","context":"prop:children"},
        {"original":"\"Suggestions\"","chinese":"\"建议\"","context":"prop:aria-label"},
        {"original":"\"browser tab\"","chinese":"\"浏览器标签页\"","context":"prop:children"},
        {"original":"\"Esc to stop\"","chinese":"\"按 Esc 停止\"","context":"prop:children"},
        {"original":"\"(unchanged)\"","chinese":"\"（未更改）\"","context":"prop:placeholder"},
        {"original":"\"at the start\"","chinese":"\"在开头\"","context":"prop:children"},
        {"original":"\"Plugin field\"","chinese":"\"插件字段\"","context":"prop:aria-label"},
        {"original":"\"Back to list\"","chinese":"\"返回列表\"","context":"prop:children"},
        {"original":"\"Message text\"","chinese":"\"消息文本\"","context":"prop:aria-label"},
        {"original":"\"Not detected\"","chinese":"\"未检测到\"","context":"prop:children"},
        {"original":"\"Dependencies\"","chinese":"\"依赖项\"","context":"prop:children"},
        {"original":"\"Restrictions\"","chinese":"\"限制\"","context":"prop:children"},
        {"original":"\"Send request\"","chinese":"\"发送请求\"","context":"prop:children"},
        {"original":"\"Review trust\"","chinese":"\"审查信任\"","context":"prop:children"},
        {"original":"\"Clear search\"","chinese":"\"清除搜索\"","context":"prop:title"},
        {"original":"\"Session name\"","chinese":"\"会话名称\"","context":"prop:aria-label"},
        {"original":"\"View details\"","chinese":"\"查看详情\"","context":"prop:children"},
        {"original":"\", full answer\"","chinese":"\"，完整回复\"","context":"prop:aria-label"},
        {"original":"\"Continue here\"","chinese":"\"从此继续\"","context":"prop:label"},
        {"original":"\"Plugin choice\"","chinese":"\"插件选择\"","context":"prop:aria-label"},
        {"original":"\"No output yet\"","chinese":"\"暂无输出\"","context":"prop:children"},
        {"original":"\"Custom agents\"","chinese":"\"自定义智能体\"","context":"prop:title"},
        {"original":"\"Send feedback\"","chinese":"\"发送反馈\"","context":"prop:children"},
        {"original":"\"Dismiss error\"","chinese":"\"忽略错误\"","context":"prop:aria-label"},
        {"original":"\"Message input\"","chinese":"\"消息输入框\"","context":"prop:aria-label"},
        {"original":"\"End of command\"","chinese":"\"命令结束\"","context":"prop:label"},
        {"original":"\"Remove comment\"","chinese":"\"移除批注\"","context":"prop:title"},
        {"original":"\"Status message\"","chinese":"\"状态消息\"","context":"prop:children"},
        {"original":"\"Add MCP server\"","chinese":"\"添加 MCP 服务器\"","context":"prop:children"},
        {"original":"\"Not authorized\"","chinese":"\"未授权\"","context":"prop:children"},
        {"original":"\"Estimated cost\"","chinese":"\"预估费用\"","context":"prop:label"},
        {"original":"\"Usage by model\"","chinese":"\"按模型查看用量\"","context":"prop:children"},
        {"original":"\"Get more usage\"","chinese":"\"获取更多用量\"","context":"prop:children"},
        {"original":"\"Reload plugins\"","chinese":"\"重新加载插件\"","context":"prop:title"},
        {"original":"\"A settings file\"","chinese":"\"某个设置文件\"","context":"prop:children"},
        {"original":"\"to stop editing\"","chinese":"\"以停止编辑\"","context":"prop:children"},
        {"original":"\"Permission rule\"","chinese":"\"权限规则\"","context":"prop:aria-label"},
        {"original":"\"Show in session\"","chinese":"\"在会话中显示\"","context":"prop:children"},
        {"original":"\"Search sessions\"","chinese":"\"搜索会话\"","context":"prop:title"},
        {"original":"\"Session manager\"","chinese":"\"会话管理器\"","context":"prop:children"},
        {"original":"\"Filter by status\"","chinese":"\"按状态筛选\"","context":"prop:title"},
        {"original":"\"Remove attachment\"","chinese":"\"移除附件\"","context":"prop:title"},
        {"original":"\"All lines in view\"","chinese":"\"视图中的所有行\"","context":"prop:children"},
        {"original":"\"Finish onboarding\"","chinese":"\"完成新手引导\"","context":"prop:children"},
        {"original":"\"Excluded commands\"","chinese":"\"已排除的命令\"","context":"prop:children"},
        {"original":"\"Configure options\"","chinese":"\"配置选项\"","context":"prop:title"},
        {"original":"\"Open on claude.ai\"","chinese":"\"在 claude.ai 打开\"","context":"prop:children"},
        {"original":"\"Authorization code\"","chinese":"\"授权码\"","context":"prop:aria-label"},
        {"original":"\"Send side question\"","chinese":"\"发送侧边提问\"","context":"prop:aria-label"},
        {"original":"\"Enabled by default\"","chinese":"\"默认开启\"","context":"prop:children"},
        {"original":"\", or add one below\"","chinese":"\"，或在下方添加\"","context":"prop:children"},
        {"original":"\"Total code changes\"","chinese":"\"代码变更总计\"","context":"prop:label"},
        {"original":"\"Save configuration\"","chinese":"\"保存配置\"","context":"prop:children"},
        {"original":"\"Close preview (Esc)\"","chinese":"\"关闭预览 (Esc)\"","context":"prop:title"},
        {"original":"\"Continue in browser\"","chinese":"\"在浏览器中继续\"","context":"prop:children"},
        {"original":"\"Try something like:\"","chinese":"\"试试这样:\"","context":"prop:children"},
        {"original":"\"Ask a side question\"","chinese":"\"提出侧边提问\"","context":"prop:placeholder"},
        {"original":"\"No hooks configured\"","chinese":"\"未配置钩子\"","context":"prop:children"},
        {"original":"\" Configure them in \"","chinese":"\" 在其中配置：\"","context":"prop:children"},
        {"original":"\"No matching servers\"","chinese":"\"没有匹配的服务器\"","context":"prop:children"},
        {"original":"\"Rewind code to here\"","chinese":"\"回滚代码到此处\"","context":"prop:children"},
        {"original":"\"No matching plugins\"","chinese":"\"没有匹配的插件\"","context":"prop:children"},
        {"original":"\"Claude Code session\"","chinese":"\"Claude Code 会话\"","context":"prop:aria-label"},
        {"original":"\"Uncommitted changes\"","chinese":"\"未提交的更改\"","context":"prop:aria-label"},
        {"original":"\"Something went wrong\"","chinese":"\"出错了\"","context":"prop:children"},
        {"original":"\"Different repository\"","chinese":"\"不同仓库\"","context":"prop:children"},
        {"original":"\"Why Claude Code asks\"","chinese":"\"为什么 Claude Code 要询问\"","context":"prop:aria-label"},
        {"original":"\"Esc to send comments\"","chinese":"\"按 Esc 发送批注\"","context":"prop:children"},
        {"original":"\"Paste the code here:\"","chinese":"\"在此粘贴授权码:\"","context":"prop:children"},
        {"original":"\"Total duration (API)\"","chinese":"\"总时长 (API)\"","context":"prop:label"},
        {"original":"\"Bookmarked responses\"","chinese":"\"已收藏的回复\"","context":"prop:aria-label"},
        {"original":"\"open the sign-in page\"","chinese":"\"打开登录页面\"","context":"prop:children"},
        {"original":"\"Total duration (wall)\"","chinese":"\"总时长 (实际)\"","context":"prop:label"},
        {"original":"\"No cloud sessions yet\"","chinese":"\"还没有云端会话\"","context":"prop:children"},
        {"original":"\"Sign in to Claude Code\"","chinese":"\"登录 Claude Code\"","context":"prop:aria-label"},
        {"original":"\"Claude.ai subscription\"","chinese":"\"Claude.ai 订阅\"","context":"prop:children"},
        {"original":"\"Turn on Remote Control\"","chinese":"\"开启远程控制\"","context":"prop:children"},
        {"original":"\"Learn more about hooks\"","chinese":"\"了解更多关于钩子的信息\"","context":"prop:children"},
        {"original":"\"Fork session from here\"","chinese":"\"从此处复刻会话\"","context":"prop:children"},
        {"original":"\"Details of the request\"","chinese":"\"请求详情\"","context":"prop:aria-label"},
        {"original":"\"Select an output style\"","chinese":"\"选择输出样式\"","context":"prop:aria-label"},
        {"original":"\"Branch switch failed: \"","chinese":"\"分支切换失败：\"","context":"prop:children"},
        {"original":"\"Expand session manager\"","chinese":"\"展开会话管理器\"","context":"prop:title"},
        {"original":"\"Expand account & usage\"","chinese":"\"展开账户与用量\"","context":"prop:title"},
        {"original":"\"Compacting conversation\"","chinese":"\"压缩对话中\"","context":"prop:children"},
        {"original":"\"Open user settings file\"","chinese":"\"打开用户设置文件\"","context":"prop:children"},
        {"original":"\"Response can't be shown\"","chinese":"\"无法显示回复\"","context":"prop:children"},
        {"original":"\"Branch switch skipped: \"","chinese":"\"分支切换已跳过：\"","context":"prop:children"},
        {"original":"\"Couldn't show this part.\"","chinese":"\"无法显示此部分。\"","context":"prop:children"},
        {"original":"\"Output is not available.\"","chinese":"\"输出不可用。\"","context":"prop:children"},
        {"original":"\" directly or ask Claude.\"","chinese":"\" 直接操作，或询问 Claude。\"","context":"prop:children"},
        {"original":"\"Reload and keep my edits\"","chinese":"\"重新加载并保留我的修改\"","context":"prop:children"},
        {"original":"\"Install Chrome extension\"","chinese":"\"安装 Chrome 扩展\"","context":"prop:children"},
        {"original":"\"Microphone access is off\"","chinese":"\"麦克风访问已关闭\"","context":"prop:aria-label"},
        {"original":"\"Collapse session manager\"","chinese":"\"折叠会话管理器\"","context":"prop:title"},
        {"original":"\"Collapse account & usage\"","chinese":"\"折叠账户与用量\"","context":"prop:title"},
        {"original":"\"No MCP servers configured\"","chinese":"\"未配置 MCP 服务器\"","context":"prop:children"},
        {"original":"\"Can't be uninstalled here\"","chinese":"\"无法在此处卸载\"","context":"prop:title"},
        {"original":"\"Teleported from the cloud\"","chinese":"\"从云端传送而来\"","context":"prop:children"},
        {"original":"\"No preview for this option\"","chinese":"\"此选项没有预览\"","context":"prop:children"},
        {"original":"\"Reopen authentication page\"","chinese":"\"重新打开认证页面\"","context":"prop:children"},
        {"original":"\"Original working directory\"","chinese":"\"原始工作目录\"","context":"prop:children"},
        {"original":"\"Allow unsandboxed fallback\"","chinese":"\"允许非沙盒回退\"","context":"prop:children"},
        {"original":"\"For example npm run test:*\"","chinese":"\"例如 npm run test:*\"","context":"prop:placeholder"},
        {"original":"\"Command pattern to exclude\"","chinese":"\"要排除的命令模式\"","context":"prop:aria-label"},
        {"original":"\"No output styles available\"","chinese":"\"没有可用的输出样式\"","context":"prop:children"},
        {"original":"\"What you can do about this\"","chinese":"\"你可以采取的措施\"","context":"prop:title"},
        {"original":"\"How do you want to sign in?\"","chinese":"\"你想如何登录？\"","context":"prop:children"},
        {"original":"\"Press Enter to compact now.\"","chinese":"\"按 Enter 立即压缩。\"","context":"prop:hint"},
        {"original":"\"Start one at claude.ai/code\"","chinese":"\"在 claude.ai/code 开启一个\"","context":"prop:children"},
        {"original":"\"Fork session and rewind code\"","chinese":"\"复刻会话并回滚代码\"","context":"prop:children"},
        {"original":"\"To add or modify hooks, edit \"","chinese":"\"要添加或修改钩子，请编辑 \"","context":"prop:children"},
        {"original":"\"Reload the window to continue.\"","chinese":"\"重新加载窗口以继续。\"","context":"prop:children"},
        {"original":"\"Anthropic Console (no API key)\"","chinese":"\"Anthropic Console（无 API key）\"","context":"prop:children"},
        {"original":"\"No permission rules are saved.\"","chinese":"\"未保存任何权限规则。\"","context":"prop:children"},
        {"original":"\"Click to see usage or compact.\"","chinese":"\"点击查看用量或压缩。\"","context":"prop:hint"},
        {"original":"\"Trust marketplace and continue\"","chinese":"\"信任市场源并继续\"","context":"prop:children"},
        {"original":"\"No longer shown in the session\"","chinese":"\"不再显示于会话中\"","context":"prop:children"},
        {"original":"\"Example of what Claude suggests\"","chinese":"\"Claude 建议的示例\"","context":"prop:children"},
        {"original":"\"Yes, set auto mode as my default\"","chinese":"\"是，将自动模式设为我的默认\"","context":"prop:children"},
        {"original":"\"Replaces every match in the file.\"","chinese":"\"替换文件中的所有匹配项。\"","context":"prop:children"},
        {"original":"\"Then paste the code it shows you:\"","chinese":"\"然后粘贴它显示的授权码:\"","context":"prop:children"},
        {"original":"\" Couldn't turn it off. Try again.\"","chinese":"\" 无法关闭。请重试。\"","context":"prop:children"},
        {"original":"\"Learn more about Claude in Chrome\"","chinese":"\"了解更多关于 Claude in Chrome 的信息\"","context":"prop:children"},
        {"original":"\"Click a bookmark to show it here.\"","chinese":"\"点击收藏项在此处显示。\"","context":"prop:children"},
        {"original":"\"The change has unusual characters.\"","chinese":"\"修改内容含有异常字符。\"","context":"prop:text"},
        {"original":"\"Cloud sessions could not be loaded\"","chinese":"\"无法加载云端会话\"","context":"prop:children"},
        {"original":"\"The address has unusual characters.\"","chinese":"\"地址含有异常字符。\"","context":"prop:children"},
        {"original":"\" (managed policy hooks still apply)\"","chinese":"\"（托管策略钩子仍然生效）\"","context":"prop:children"},
        {"original":"\"Sign in with your claude.ai account\"","chinese":"\"使用你的 claude.ai 账户登录\"","context":"prop:children"},
        {"original":"\"sign in on a page that shows a code\"","chinese":"\"在显示授权码的页面上登录\"","context":"prop:children"},
        {"original":"\"Update plugin to the latest version\"","chinese":"\"将插件更新到最新版本\"","context":"prop:title"},
        {"original":"\" Turn the sandbox on to change this.\"","chinese":"\" 开启沙盒以更改此项。\"","context":"prop:children"},
        {"original":"\"Press Enter to see usage or compact.\"","chinese":"\"按 Enter 查看用量或压缩。\"","context":"prop:hint"},
        {"original":"\"This plugin's options weren't saved.\"","chinese":"\"此插件的选项未保存。\"","context":"prop:title"},
        {"original":"\"Couldn't send your answer. Try again.\"","chinese":"\"无法发送你的回答。请重试。\"","context":"prop:children"},
        {"original":"\" The details below may be out of date.\"","chinese":"\" 以下详情可能已过期。\"","context":"prop:children"},
        {"original":"\"No memories saved for this project yet\"","chinese":"\"此项目还没有保存记忆\"","context":"prop:children"},
        {"original":"\"Choose your organization in the browser\"","chinese":"\"在浏览器中选择你的组织\"","context":"prop:children"},
        {"original":"\" Set by a higher-priority configuration.\"","chinese":"\" 由更高优先级的配置设定。\"","context":"prop:children"},
        {"original":"\"Matcher (leave empty to match everything)\"","chinese":"\"匹配器（留空匹配全部）\"","context":"prop:label"},
        {"original":"\"This session couldn't reload its plugins.\"","chinese":"\"此会话无法重新加载其插件。\"","context":"prop:message"},
        {"original":"\"Agents and tasks show here while they run.\"","chinese":"\"智能体和任务运行时会显示在这里。\"","context":"prop:children"},
        {"original":"\"What you typed or pasted here was dropped.\"","chinese":"\"你在此输入或粘贴的内容已被丢弃。\"","context":"prop:children"},
        {"original":"\"Command pattern, for example npm run test:*\"","chinese":"\"命令模式，例如 npm run test:*\"","context":"prop:placeholder"},
        {"original":"\"Pay for API usage without creating an API key\"","chinese":"\"按 API 用量付费，无需创建 API key\"","context":"prop:children"},
        {"original":"\"Conversation was compacted to free up context.\"","chinese":"\"对话已压缩以释放上下文。\"","context":"prop:children"},
        {"original":"\"Saved memories are kept while auto-memory is off.\"","chinese":"\"自动记忆关闭时，已保存的记忆会保留。\"","context":"prop:children"},
        {"original":"\"Signing in again replaces the stored authorization.\"","chinese":"\"重新登录将替换已存储的授权。\"","context":"prop:children"},
        {"original":"\"Scroll to the end of the message before approving it.\"","chinese":"\"批准前请先滚动到消息末尾。\"","context":"prop:children"},
        {"original":"\"A new forked session will be created after rewinding.\"","chinese":"\"回滚后将创建一个新的复刻会话。\"","context":"prop:children"},
        {"original":"'Once installed, choose \"Reconnect extension\" to connect.'","chinese":"'安装完成后，选择“重新连接扩展”以连接。'","context":"prop:children"},
        {"original":"\"Commands matching these patterns run outside the sandbox.\"","chinese":"\"匹配这些模式的命令在沙盒外运行。\"","context":"prop:children"},
        {"original":"\"Show sessions that need input, are working, or are unread\"","chinese":"\"显示需要输入、正在工作或未读的会话\"","context":"prop:title"},
        {"original":"\"This list leaves out allow rules that are off in auto mode.\"","chinese":"\"此列表不包含在自动模式下关闭的允许规则。\"","context":"prop:children"},
        {"original":"\"The task could not be stopped. It may have finished already.\"","chinese":"\"无法停止该任务。它可能已经完成。\"","context":"prop:children"},
        {"original":"\"The agent could not be stopped. It may have finished already.\"","chinese":"\"无法停止该智能体。它可能已经完成。\"","context":"prop:children"},
        {"original":"\"Use your Claude subscription (Individual, Team, or Enterprise)\"","chinese":"\"使用你的 Claude 订阅（Individual、Team 或 Enterprise）\"","context":"prop:title"},
        {"original":"\"The allowed domains are set by a higher-priority configuration.\"","chinese":"\"允许的域名由更高优先级的配置设定。\"","context":"prop:children"},
        {"original":"\"Enterprise managed settings allow only managed permission rules.\"","chinese":"\"企业托管设置仅允许托管权限规则。\"","context":"prop:children"},
        {"original":"\"This file is not plain text, so it can only be edited in the editor.\"","chinese":"\"此文件不是纯文本，因此只能在编辑器中编辑。\"","context":"prop:children"},
        {"original":"\"Bookmark a response with the bookmark button under it to keep it here.\"","chinese":"\"使用回复下方的收藏按钮收藏回复，即可保留在这里。\"","context":"prop:children"},
        {"original":"\"Rules you add or remove here are written to the settings file you choose.\"","chinese":"\"在这里添加或移除的规则会写入你选择的设置文件。\"","context":"prop:children"},
        {"original":"\"Rules you add or remove here are written to the settings file you choose. \"","chinese":"\"在这里添加或移除的规则会写入你选择的设置文件。 \"","context":"prop:children"},
        {"original":"\"The plugin's options changed while this form was open. Go back and open them again.\"","chinese":"\"此表单打开期间插件的选项发生了变化。请返回并重新打开。\"","context":"prop:message"},
        {"original":"\"Some of this agent's newer messages could not be read again, so a few may be missing.\"","chinese":"\"此智能体较新的部分消息无法再次读取，可能缺少几条。\"","context":"prop:children"},
        {"original":"\"If the browser didn't open, or shows a connection error for localhost, visit this URL:\"","chinese":"\"如果浏览器没有打开，或显示 localhost 连接错误，请访问此 URL:\"","context":"prop:children"},
        {"original":"\"The agent's earlier messages could not be read; showing what has arrived in this window.\"","chinese":"\"无法读取此智能体较早的消息；显示本窗口已收到的内容。\"","context":"prop:children"},
        {"original":"\"This memory contains hidden characters. They are spelled out above and kept in the file.\"","chinese":"\"此记忆含有隐藏字符。它们已在上方逐字显示，并保留在文件中。\"","context":"prop:children"},
        {"original":"\"Another prompt is waiting under this one. Switching mode can answer it without showing it.\"","chinese":"\"此提示下方还有另一条等待中的提示。切换模式可以在不显示它的情况下回答。\"","context":"prop:children"},
        {"original":"\"If the redirect page shows a connection error, paste the URL from your browser's address bar:\"","chinese":"\"如果重定向页面显示连接错误，请粘贴浏览器地址栏中的 URL:\"","context":"prop:children"},
        {"original":"\"This session runs on another machine, so its permission rules can be viewed here but not changed.\"","chinese":"\"此会话在另一台机器上运行，因此其权限规则在此处只能查看，不能更改。\"","context":"prop:children"},
        {"original":"\"It was held because this session or the sender bypasses permission prompts and the other does not.\"","chinese":"\"它被暂扣是因为此会话或发送者绕过权限提示，而另一方没有。\"","context":"prop:children"},
        {"original":"\"Click a hook to view, edit, or remove it. Managed, plugin, session, and built-in hooks are read-only.\"","chinese":"\"点击钩子可查看、编辑或移除。托管、插件、会话和内置钩子是只读的。\"","context":"prop:children"},
        {"original":"\"Setup teaches auto mode about your repos, tools, and services. It takes about a minute, in a terminal.\"","chinese":"\"设置会让自动模式了解你的仓库、工具和服务。大约需要一分钟，在终端中进行。\"","context":"prop:children"},
        {"original":"\"This hook contains hidden characters. They are invisible in these fields; the list shows them as codes.\"","chinese":"\"此钩子含有隐藏字符。它们在这些字段中不可见；列表以代码形式显示。\"","context":"prop:children"},
        {"original":"\"Complete the sign-in in the browser window that opened. You have five minutes; closing this dialog cancels it.\"","chinese":"\"在已打开的浏览器窗口中完成登录。你有五分钟时间；关闭此对话框将取消登录。\"","context":"prop:children"},
        {"original":"\"It was held because this session bypasses permission prompts, and the sender did not state its permission mode.\"","chinese":"\"它被暂扣是因为此会话绕过权限提示，而发送者未声明其权限模式。\"","context":"prop:children"},
        {"original":"\"In bypass permissions mode, Claude Code will not ask for your approval before running potentially dangerous commands.\"","chinese":"\"在绕过权限验证模式下，Claude Code 在运行潜在危险命令前不会请求你的批准。\"","context":"prop:children"},
        {"original":"\"The rule is deleted from its settings file and stops applying to this session once Claude Code has re-read its settings.\"","chinese":"\"规则会从其设置文件中删除，并在 Claude Code 重新读取设置后停止对此会话生效。\"","context":"prop:children"},
        {"original":"\"When a command fails because of a sandbox restriction, Claude may retry it outside the sandbox, with the usual permission prompts.\"","chinese":"\"当命令因沙盒限制而失败时，Claude 可能会在沙盒外重试，并照常应用权限提示。\"","context":"prop:children"},
        {"original":"\"Enterprise managed settings allow only managed permission rules. Rules from other settings files are shown below but are not in effect.\"","chinese":"\"企业托管设置仅允许托管权限规则。来自其他设置文件的规则会在下方显示但不生效。\"","context":"prop:children"},
        {"original":"\"Only hooks from managed settings can run. Hooks from user, project, local, and flag settings are blocked, and managed hooks are not shown here.\"","chinese":"\"只有托管设置中的钩子可以运行。用户、项目、本地和命令行参数设置的钩子被阻止，托管钩子不在此显示。\"","context":"prop:children"},
        {"original":"\"Always deliver is paused because this session now runs commands without asking. When it asks before acting again, messages will be delivered without review.\"","chinese":"\"始终投递已暂停，因为此会话现在无需询问即可运行命令。当它再次在执行前询问时，消息将不经审查直接投递。\"","context":"prop:children"},
        {"original":"\"Complete the sign-in in the browser window that opened; it ends on a page that shows a code to paste below. You have five minutes; closing this dialog cancels it.\"","chinese":"\"在已打开的浏览器窗口中完成登录；最后会显示一个需粘贴到下方的授权码页面。你有五分钟时间；关闭此对话框将取消登录。\"","context":"prop:children"},
        {"original":"\"Your organization restricts hooks to managed and plugin sources. Hooks from user, project, local, and flag settings will not run, and managed hooks are not shown here.\"","chinese":"\"你的组织将钩子限制为托管和插件来源。用户、项目、本地和命令行参数设置的钩子不会运行，托管钩子不在此显示。\"","context":"prop:children"},
        {"original":"\"Site-level permissions are inherited from the Chrome extension. Manage permissions in the Chrome extension settings to control which sites Claude can browse, click, and type on.\"","chinese":"\"站点级权限继承自 Chrome 扩展。请在 Chrome 扩展设置中管理权限，以控制 Claude 可以浏览、点击和输入的网站。\"","context":"prop:children"},
        {"original":"\"When on, Claude in Chrome connects in the sessions open in this window and in every new session, here and outside this editor. When off, it connects here only when you use @browser.\"","chinese":"\"开启后，Claude in Chrome 会连接此窗口中打开的会话及每个新会话（无论是否在此编辑器中）。关闭后，仅在你使用 @browser 时才连接。\"","context":"prop:children"},
        {"original":"\"Saved to .mcp.json and shared with everyone who opens this project. In IDE sessions, project servers connect without a separate approval step. If no folder is open, this writes to your home directory.\"","chinese":"\"保存到 .mcp.json，并对所有打开此项目的人共享。在 IDE 会话中，项目服务器无需单独批准即可连接。如果没有打开文件夹，将写入你的主目录。\"","context":"prop:children"},
        {"original":"\"Authorize design-system access with your claude.ai account. This is separate from this session's sign-in and changes nothing else. The authorization is stored on this machine and used by every session on it.\"","chinese":"\"使用你的 claude.ai 账户授权设计系统访问。这与本会话的登录相互独立，不会更改其他内容。授权保存在本机上，供本机上的所有会话使用。\"","context":"prop:children"},
        {"original":"\"Claude in Chrome works with the Chrome extension to let you control your browser directly from Claude Code. Navigate websites, fill forms, capture screenshots, record GIFs, and debug with console logs and network requests.\"","chinese":"\"Claude in Chrome 与 Chrome 扩展配合，让你直接从 Claude Code 控制浏览器。可浏览网站、填写表单、截取屏幕、录制 GIF，并通过控制台日志和网络请求调试。\"","context":"prop:children"},
        {"original":"\"Nothing is sent. Your feedback, environment info, and the current session transcript are saved on this computer as one file, with known API keys and tokens removed. Send that file to your Anthropic account representative or attach it to your support request.\"","chinese":"\"不会发送任何内容。你的反馈、环境信息和当前会话记录会作为一个文件保存在本机上，其中已移除已知的 API key 和令牌。请将该文件发送给你的 Anthropic 客户代表，或附加到你的支持请求中。\"","context":"prop:children"},
        {"original":"\"Plugins can run code on your computer, with access to your files and shell. Make sure you trust a plugin before installing, updating, or using it. Anthropic does not control what MCP servers, files, or other software are included in plugins and cannot verify that they will work as intended or that they won't change.\"","chinese":"\"插件可以在你的电脑上运行代码，并访问你的文件和 shell。安装、更新或使用插件前，请确保你信任它。Anthropic 不控制插件中包含哪些 MCP 服务器、文件或其他软件，也无法验证它们是否按预期工作或不会更改。\"","context":"prop:children"},
        {"original":"\"From \",([^,\\]\\[]+)","chinese":"\"来自 \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":5},
        {"original":"\"Show more\",([^,\\]\\[]+)","chinese":"\"显示更多\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":5},
        {"original":"([^,\\]\\[]+),\"New group\"","chinese":"$1,\"新建分组\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":4},
        {"original":"\"Show less\",([^,\\]\\[]+)","chinese":"\"收起\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":3},
        {"original":"([^,\\]\\[]+),\" to close\"","chinese":"$1,\" 关闭\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":3},
        {"original":"([^,\\]\\[]+),\" more\"","chinese":"$1,\" 更多\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":3},
        {"original":"\"Plugins\",([^,\\]\\[]+)","chinese":"\"插件\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":3},
        {"original":"\"Compacted\",([^,\\]\\[]+)","chinese":"\"已压缩\",$1","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":2},
        {"original":"\"Tap or hold to record\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"点按或按住以录制\",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":2},
        {"original":"\"Tap or hold to record\",([^,\\]\\[]+)","chinese":"\"点按或按住以录制\",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":2},
        {"original":"\"from \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"来自 \",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":2},
        {"original":"\"Built-in\",([^,\\]\\[]+)","chinese":"\"内置\",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":2},
        {"original":"`Show ([^,\"'`]{1,60}?) ([^,\"'`]{1,60}?)`","chinese":"`显示 $1 $2`","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:aria-label","hits":1},
        {"original":"\"Comments\",([^,\\]\\[]+)","chinese":"\"批注\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"`Remove comment ([^,\"'`]{1,60}?)`","chinese":"`移除批注 $1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:aria-label","hits":1},
        {"original":"\"from \",([^,\\]\\[]+),\"\\?\"","chinese":"\"来自 \",$1,\"？\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"`([^,\"'`]{1,60}?) more ([^,\"'`]{1,60}?)`","chinese":"`还有 $1 $2`","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        {"original":"\"Long lines are cut here\\. \",([^,\\]\\[]+)","chinese":"\"长行在此截断。\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"after \",([^,\\]\\[]+)","chinese":"\"在 \",$1,\" 之后\"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Open artifact\",([^,\\]\\[]+)","chinese":"\"打开 Artifact\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Bedrock, Foundry, or Vertex\",([^,\\]\\[]+)","chinese":"\"Bedrock、Foundry 或 Vertex\",$1","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Report from \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"报告，来自 \",$1,$2,$3","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)+复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" plugin\"","chinese":"$1,\" 个插件\"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1},
        {"original":"\"Showing the end of \",([^,\\]\\[]+),\" of output\\.\"","chinese":"\"显示输出的末尾 \",$1,\"。\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"Output\"","chinese":"$1,\"输出\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" earlier \",([^,\\]\\[]+)","chinese":"$1,\" 更早的 \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        {"original":"`Started by ([^,\"'`]{1,60}?)`","chinese":"`由 $1 启动`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-label","hits":1},
        {"original":"\"Spawned by \",([^,\\]\\[]+)","chinese":"\"由 \",$1,\" 派生\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"Prompt\"","chinese":"$1,\"提示词\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"`below ([^,\"'`]{1,60}?)`","chinese":"`低于 $1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Found \",([^,\\]\\[]+),\" new problem\",([^,\\]\\[]+)","chinese":"\"发现 \",$1,\" 个新问题\"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        {"original":"\"No, keep \",([^,\\]\\[]+)","chinese":"\"不，保留 \",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Review PR #\",([^,\\]\\[]+)","chinese":"\"审查 PR #\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" of 2\"","chinese":"$1,\" / 2\"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Submitting this report will send the entire current conversation to Anthropic for future improvements to our products and models\\.\",\" \",([^,\\]\\[]+)","chinese":"\"提交此报告会将当前完整对话发送给 Anthropic，用于改进我们的产品和模型。\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"All hooks are currently disabled by a managed settings file\\. You have\",\" \",([^,\\]\\[]+),\" configured that will not run\\.\"","chinese":"\"所有钩子目前已被托管设置文件停用。你有\",\" \",$1,\" 个已配置的钩子不会运行。\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Hooks run your commands, prompts, or HTTP calls in response to Claude Code events like tool calls and prompt submission\\.\",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"钩子会在工具调用、提示提交等 Claude Code 事件发生时运行你的命令、提示词或 HTTP 调用。\",$1,$2,$3","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)+复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" configured\"","chinese":"$1,\" 个已配置\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Held message from another session\",([^,\\]\\[]+)","chinese":"\"来自另一会话的暂扣消息\",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"From \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"来自 \",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"'To deliver messages from any sender without review by default, set \"crossSessionInbound\" to \"accept\"\\. Claude may then act on messages before you have read them\\.',\" \",([^,\\]\\[]+)","chinese":"'要默认不经审查投递来自任何发送者的消息，请将 \"crossSessionInbound\" 设为 \"accept\"。Claude 可能会在你阅读之前就处理消息。',\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"`Always deliver is on for this session, for messages from ([^,\"'`]{1,60}?)\\.`","chinese":"`本会话已开启始终投递，适用于来自 $1 的消息。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" unused \\(\",([^,\\]\\[]+),\"\\)\"","chinese":"$1,\" 未使用（\",$2,\"）\"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        {"original":"\"Save to file offers the name\",\" \",([^,\\]\\[]+)","chinese":"\"保存到文件时使用此名称\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Claude in Chrome in this session:\",\" \",([^,\\]\\[]+)","chinese":"\"本会话中的 Claude in Chrome：\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Manage permissions\",([^,\\]\\[]+)","chinese":"\"管理权限\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Reconnect extension\",([^,\\]\\[]+)","chinese":"\"重新连接扩展\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Rules and workspace directories come from the running session, including approvals made for this session only and rules set when the session started\\.\",\" \",([^,\\]\\[]+),\"Workspace directories are listed here for reference\\.\"","chinese":"\"规则和工作区目录来自正在运行的会话，包括仅对本会话生效的批准以及会话启动时设置的规则。\",\" \",$1,\"工作区目录在此仅作参考显示。\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Workspace \\(\",([^,\\]\\[]+),\"\\)\"","chinese":"\"工作区（\",$1,\"）\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Remove \",([^,\\]\\[]+),\" rule\\?\"","chinese":"\"移除 \",$1,\" 规则？\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Resets \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"重置 \",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        {"original":"\" in \",([^,\\]\\[]+)","chinese":"\" 于 \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Nothing over \",([^,\\]\\[]+),\"% in this period\\. Try the other period\\.\"","chinese":"\"此期间没有超过 \",$1,\"% 的用量。试试另一个期间。\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"Effort\",([^,\\]\\[]+)","chinese":"$1,\"强度\",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        {"original":"`([^,\"'`]{1,60}?)% context used, click to compact`","chinese":"`已用 $1% 上下文，点击压缩`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-label","hits":1},
        {"original":"`([^,\"'`]{1,60}?)% context used, see usage or compact`","chinese":"`已用 $1% 上下文，查看用量或压缩`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-label","hits":1},
        {"original":"`([^,\"'`]{1,60}?)% of context remaining until auto-compact\\.`","chinese":"`距离自动压缩还剩 $1% 上下文。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:text","hits":1},
        {"original":"([^,\\]\\[]+),\" to stop\"","chinese":"$1,\" 停止\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Switched to \",([^,\\]\\[]+)","chinese":"\"已切换到 \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"`([^,\"'`]{1,60}?)\\. Shift\\+Tab goes to the request\\.`","chinese":"`$1。Shift+Tab 回到请求。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-description","hits":1},
        {"original":"`Microphone access is off\\. Turn it on in ([^,\"'`]{1,60}?)\\.`","chinese":"`麦克风访问已关闭。请在 $1 中开启。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"All \",([^,\\]\\[]+),\" built-in \",([^,\\]\\[]+)","chinese":"\"全部 \",$1,\" 个内置 \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" installs\"","chinese":"$1,\" 次安装\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Marketplaces\",([^,\\]\\[]+)","chinese":"\"市场源\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"\"Switch to \",([^,\\]\\[]+)","chinese":"\"切换到 \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Edit prompt and retry with \",([^,\\]\\[]+)","chinese":"\"编辑提示词并改用 \",$1,\" 重试\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"Local\"","chinese":"$1,\"本地\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"Cloud\"","chinese":"$1,\"云端\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Switching to \",([^,\\]\\[]+)","chinese":"\"正在切换到 \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"and \",([^,\\]\\[]+),\" more\"","chinese":"\"以及另外 \",$1,\" 条\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"New session\"","chinese":"$1,\"新会话\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Diagrams first\"","chinese":"\"图表优先\"","context":"prop:placeholder"},
        {"original":"\"Review each step\"","chinese":"\"每一步都确认\"","context":"prop:label"},
        {"original":"\"Asks Claude to stop after each step and show you the change\"","chinese":"\"让 Claude 在每一步后停下来并展示修改\"","context":"prop:description"},
        {"original":"\"More\"","chinese":"\"更多\"","context":"prop:children"},
        {"original":"\"Tabs\"","chinese":"\"标签页\"","context":"prop:heading"},
        {"original":"\"Ended\"","chinese":"\"已结束\"","context":"prop:children"},
        {"original":"\"Document\"","chinese":"\"文档\"","context":"prop:label"},
        {"original":"\"the main agent\"","chinese":"\"主智能体\"","context":"prop:children"},
        {"original":"\" of the old text\"","chinese":"\" 的旧文本\"","context":"prop:aria-label"},
        {"original":"\", for every match\"","chinese":"\"，替换所有匹配项\"","context":"prop:children"},
        {"original":"\"A background task is\"","chinese":"\"有一个后台任务\"","context":"prop:tooltip"},
        {"original":"\"Background tasks are\"","chinese":"\"有后台任务正在运行\"","context":"prop:tooltip"},
        {"original":"\" (requires extension)\"","chinese":"\"（需要扩展）\"","context":"prop:children"},
        {"original":"\", or press Shift+Tab to switch\"","chinese":"\"，或按 Shift+Tab 切换\"","context":"prop:title"},
        {"original":"`([^,\"'`]{1,60}?) failed`","chinese":"`$1 失败`","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":2},
        {"original":"`([^,\"'`]{1,60}?) now runs on usage credits`","chinese":"`$1 现已按用量额度运行`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:title","hits":1},
        {"original":"` for answer ([^,\"'`]{1,60}?)`","chinese":"`，对应回答 $1`","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Fix this\"","chinese":"\"修复此项\"","context":"prop:children"},
        {"original":"\"Fix both\"","chinese":"\"修复全部\"","context":"prop:children"},
        {"original":"\"Send now\"","chinese":"\"立即发送\"","context":"prop:component"},
        {"original":"\"Copy code\"","chinese":"\"复制代码\"","context":"prop:component"},
        {"original":"\"Edited by\"","chinese":"\"编辑者：\"","context":"prop:lead"},
        {"original":"\"Empty file\"","chinese":"\"空文件\"","context":"prop:uncounted"},
        {"original":"\"Empty cell\"","chinese":"\"空单元格\"","context":"prop:uncounted"},
        {"original":"\"Hook saved\"","chinese":"\"钩子已保存\"","context":"prop:component"},
        {"original":"\"Auth token\"","chinese":"\"认证令牌\"","context":"prop:value"},
        {"original":"\"That paste\"","chinese":"\"该粘贴内容\"","context":"prop:component"},
        {"original":"\"Disk full: \"","chinese":"\"磁盘已满：\"","context":"prop:LEADING_NOTICES"},
        {"original":"\"More models\"","chinese":"\"更多模型\"","context":"prop:displayName"},
        {"original":"\"Third party\"","chinese":"\"第三方\"","context":"prop:value"},
        {"original":"\"Third Party\"","chinese":"\"第三方\"","context":"prop:value"},
        {"original":"\"Hide banner\"","chinese":"\"隐藏横幅\"","context":"prop:closeTooltip"},
        {"original":"\"Your prompt\"","chinese":"\"你的提示词\"","context":"prop:component"},
        {"original":"\"Tests failed\"","chinese":"\"测试失败\"","context":"prop:word"},
        {"original":"\"This session\"","chinese":"\"此会话\"","context":"prop:component"},
        {"original":"\"Hook removed\"","chinese":"\"钩子已移除\"","context":"prop:component"},
        {"original":"\"Memory saved\"","chinese":"\"记忆已保存\"","context":"prop:component"},
        {"original":"\"Send message\"","chinese":"\"发送消息\"","context":"prop:component"},
        {"original":"\"Send all now\"","chinese":"\"全部立即发送\"","context":"prop:component"},
        {"original":"\"Notebook cell\"","chinese":"\"Notebook 单元格\"","context":"prop:run"},
        {"original":"\"Not signed in\"","chinese":"\"未登录\"","context":"prop:value"},
        {"original":"\"Not specified\"","chinese":"\"未指定\"","context":"prop:value"},
        {"original":"\"Confirm remove\"","chinese":"\"确认移除\"","context":"prop:component"},
        {"original":"\"Memory deleted\"","chinese":"\"记忆已删除\"","context":"prop:component"},
        {"original":"\"Confirm delete\"","chinese":"\"确认删除\"","context":"prop:confirmLabel"},
        {"original":"\"Dismiss notice\"","chinese":"\"忽略通知\"","context":"prop:closeTooltip"},
        {"original":"\"Switched model\"","chinese":"\"已切换模型\"","context":"prop:shortLabel"},
        {"original":"\"Proposed change\"","chinese":"\"建议的修改\"","context":"prop:onClick"},
        {"original":"\"Hide onboarding\"","chinese":"\"隐藏新手引导\"","context":"prop:ariaLabel"},
        {"original":"\"Remove bookmark\"","chinese":"\"移除收藏\"","context":"prop:component"},
        {"original":"\"Command killed: \"","chinese":"\"命令被终止：\"","context":"prop:LEADING_NOTICES"},
        {"original":"\"Show all options\"","chinese":"\"显示全部选项\"","context":"prop:words"},
        {"original":"\"What went wrong?\"","chinese":"\"出了什么问题？\"","context":"prop:component"},
        {"original":"\"URL is required.\"","chinese":"\"URL 是必填项。\"","context":"prop:component"},
        {"original":"\"Empties the file.\"","chinese":"\"清空文件。\"","context":"prop:children"},
        {"original":"\"Rule is required.\"","chinese":"\"规则是必填项。\"","context":"prop:component"},
        {"original":"\"Dictation started\"","chinese":"\"听写已开始\"","context":"prop:component"},
        {"original":"\"Dictation stopped\"","chinese":"\"听写已停止\"","context":"prop:component"},
        {"original":"\"Bookmark response\"","chinese":"\"收藏回复\"","context":"prop:component"},
        {"original":"\"Archived sessions\"","chinese":"\"已归档的会话\"","context":"prop:name"},
        {"original":"\"Running Stop hooks\"","chinese":"\"正在运行 Stop 钩子\"","context":"prop:STOP_HOOKS_STATUS"},
        {"original":"\"Resize plugin pane\"","chinese":"\"调整插件面板大小\"","context":"prop:resizeLabel"},
        {"original":"\"Apply (all models)\"","chinese":"\"应用（所有模型）\"","context":"prop:component"},
        {"original":"\"Copied to clipboard\"","chinese":"\"已复制到剪贴板\"","context":"prop:component"},
        {"original":"\"Remove from message\"","chinese":"\"从消息中移除\"","context":"prop:ariaLabel"},
        {"original":"\"Dismiss size notice\"","chinese":"\"忽略大小提示\"","context":"prop:closeTooltip"},
        {"original":"\"Disk quota used up: \"","chinese":"\"磁盘配额已用尽：\"","context":"prop:LEADING_NOTICES"},
        {"original":"\"Run outside sandbox?\"","chinese":"\"在沙盒外运行？\"","context":"prop:component"},
        {"original":"\"Overwrites the file.\"","chinese":"\"覆盖文件。\"","context":"prop:children"},
        {"original":"\"Enter the OAuth code\"","chinese":"\"输入 OAuth 授权码\"","context":"prop:component"},
        {"original":"\"Command is required.\"","chinese":"\"命令是必填项。\"","context":"prop:component"},
        {"original":"\"Use: /focus [on|off]\"","chinese":"\"用法：/focus [on|off]\"","context":"prop:component"},
        {"original":"\"Sandbox setting saved\"","chinese":"\"沙盒设置已保存\"","context":"prop:component"},
        {"original":"\"No browser tabs found\"","chinese":"\"未找到浏览器标签页\"","context":"prop:children"},
        {"original":"\"Nearly out of inodes: \"","chinese":"\"inode 即将耗尽：\"","context":"prop:LEADING_NOTICES"},
        {"original":"\"Tell us more (optional)\"","chinese":"\"告诉我们更多（可选）\"","context":"prop:component"},
        {"original":"\"Command timed out after \"","chinese":"\"命令超时，超过了 \"","context":"prop:LEADING_NOTICES"},
        {"original":"\"Sign-in command failed: \"","chinese":"\"登录命令失败：\"","context":"prop:component"},
        {"original":"\"Uninstalling didn't work.\"","chinese":"\"卸载失败。\"","context":"prop:component"},
        {"original":"\"Resize side question panel\"","chinese":"\"调整侧边提问面板大小\"","context":"prop:resizeLabel"},
        {"original":"\"Couldn't send your request\"","chinese":"\"无法发送你的请求\"","context":"prop:component"},
        {"original":"\"Click to open the agent map\"","chinese":"\"点击打开智能体地图\"","context":"prop:component"},
        {"original":"\"No slash commands available\"","chinese":"\"没有可用的斜杠命令\"","context":"prop:emptyMessage"},
        {"original":"\"Quote added to your message\"","chinese":"\"引文已添加到你的消息\"","context":"prop:onUse"},
        {"original":"\"This is a folder, not a file.\"","chinese":"\"这是文件夹，不是文件。\"","context":"prop:component"},
        {"original":"\"The sign-in did not complete.\"","chinese":"\"登录未完成。\"","context":"prop:component"},
        {"original":"\"After editing, restart Claude\"","chinese":"\"编辑后重启 Claude\"","context":"prop:component"},
        {"original":"\"Creates the file or empties it.\"","chinese":"\"创建文件或清空它。\"","context":"prop:children"},
        {"original":"\"Copying didn't work. Try again.\"","chinese":"\"复制失败。请重试。\"","context":"prop:component"},
        {"original":"\"The call had invalid parameters.\"","chinese":"\"调用包含无效参数。\"","context":"prop:component"},
        {"original":"\"Design-system access authorized.\"","chinese":"\"设计系统访问已授权。\"","context":"prop:component"},
        {"original":"\"Hide until you reload the window\"","chinese":"\"重新加载窗口前保持隐藏\"","context":"prop:closeTooltip"},
        {"original":"\"Quote added to the side question\"","chinese":"\"引文已添加到侧边提问\"","context":"prop:onUse"},
        {"original":"\"Answer needed before you continue\"","chinese":"\"需要先回答才能继续\"","context":"prop:onKeyDown"},
        {"original":"\"Creates the file or overwrites it.\"","chinese":"\"创建文件或覆盖它。\"","context":"prop:children"},
        {"original":"\"Loading the options took too long.\"","chinese":"\"加载选项耗时过长。\"","context":"prop:component"},
        {"original":"\"Something went wrong while loading.\"","chinese":"\"加载时出错了。\"","context":"prop:component"},
        {"original":"\"Command did not complete within its \"","chinese":"\"命令未在预定的 \"","context":"prop:BACKGROUND_NOTICES"},
        {"original":"\"This command started in the sandbox \"","chinese":"\"此命令在沙盒中启动，\"","context":"prop:LEADING_NOTICES"},
        {"original":"\"The details have unusual characters.\"","chinese":"\"详情含有异常字符。\"","context":"prop:caution"},
        {"original":"\"Advisor has reviewed the conversation\"","chinese":"\"Advisor 已审查此对话\"","context":"prop:component"},
        {"original":"\"Clear side questions from this editor\"","chinese":"\"清除此编辑器中的侧边提问\"","context":"prop:ariaLabel"},
        {"original":"\"This hook type cannot be edited here.\"","chinese":"\"此钩子类型无法在此编辑。\"","context":"prop:component"},
        {"original":"\"Command running in background with ID: \"","chinese":"\"命令正在后台运行，ID：\"","context":"prop:BACKGROUND_NOTICES"},
        {"original":"\"Command was moved to the background (ID: \"","chinese":"\"命令已转入后台（ID：\"","context":"prop:BACKGROUND_NOTICES"},
        {"original":"\"Advisor declined to advise on this request\"","chinese":"\"Advisor 拒绝对此请求提供建议\"","context":"prop:component"},
        {"original":"\"Ended instead of moving to the background: \"","chinese":"\"已结束而未转入后台：\"","context":"prop:LEADING_NOTICES"},
        {"original":"\"Sign in with the Cloud gateway to continue.\"","chinese":"\"请登录云端网关以继续。\"","context":"prop:component"},
        {"original":"\"Copying didn't work. Click Copy error again.\"","chinese":"\"复制失败。请再次点击“复制错误”。\"","context":"prop:error"},
        {"original":"\"It's installed, but its options couldn't be read.\"","chinese":"\"已安装，但无法读取其选项。\"","context":"prop:component"},
        {"original":"\"Press Enter to open the full text in an editor tab\"","chinese":"\"按 Enter 在编辑器标签页中打开全文\"","context":"prop:OPEN_IN_EDITOR_DESCRIPTION"},
        {"original":"\"Command was manually backgrounded by user with ID: \"","chinese":"\"命令已被用户手动转入后台，ID：\"","context":"prop:BACKGROUND_NOTICES"},
        {"original":"\"This part of the file is too large to read at once.\"","chinese":"\"文件的这一部分太大，无法一次读取。\"","context":"prop:component"},
        {"original":"\"The memory dialog reply was not in the expected shape\"","chinese":"\"记忆对话框的回复格式不符合预期\"","context":"prop:component"},
        {"original":"\"The sandbox dialog reply was not in the expected shape\"","chinese":"\"沙盒对话框的回复格式不符合预期\"","context":"prop:component"},
        {"original":"\"It's installed, but loading its options took too long.\"","chinese":"\"已安装，但加载其选项耗时过长。\"","context":"prop:component"},
        {"original":"\"Claude Code is not running, so the hook cannot be saved.\"","chinese":"\"Claude Code 未运行，因此无法保存钩子。\"","context":"prop:component"},
        {"original":"\"Sign-in method pre-selected: API usage billing (Anthropic Console)\"","chinese":"\"登录方式已预选：API 用量计费（Anthropic Console）\"","context":"prop:component"},
        {"original":"\"Sign-in method pre-selected: Claude subscription (claude.ai account)\"","chinese":"\"登录方式已预选：Claude 订阅（claude.ai 账户）\"","context":"prop:component"},
        {"original":"\"It's installed, but Claude Code couldn't be started to load its options.\"","chinese":"\"已安装，但无法启动 Claude Code 来加载其选项。\"","context":"prop:component"},
        {"original":"\"Sign-in is managed by your organization and must be completed in the terminal.\"","chinese":"\"登录由你的组织管理，必须在终端中完成。\"","context":"prop:component"},
        {"original":"\"Hooks are locked by a managed settings file, so this one cannot be edited here.\"","chinese":"\"钩子已被托管设置文件锁定，因此无法在此编辑。\"","context":"prop:component"},
        {"original":"\"Permission for this action was denied by the Claude Code auto mode classifier. Reason: \"","chinese":"\"此操作的权限被 Claude Code 自动模式分类器拒绝。原因：\"","context":"prop:AUTO_MODE_SAYS_NO"},
        {"original":"\"This hook lives in this folder's own settings.local.json, which the dialog cannot edit.\"","chinese":"\"此钩子位于此文件夹自己的 settings.local.json 中，对话框无法编辑它。\"","context":"prop:message"},
        {"original":"\"Saved, but this session still shows the previous value. It may not have picked the change up yet; reopen this dialog to check.\"","chinese":"\"已保存，但此会话仍显示旧值。它可能尚未获取更改；重新打开此对话框检查。\"","context":"prop:component"},
        {"original":"\"Saved, but this session still shows the previous state. It may not have picked the change up yet; reopen this dialog to check.\"","chinese":"\"已保存，但此会话仍显示旧状态。它可能尚未获取更改；重新打开此对话框检查。\"","context":"prop:component"},
        {"original":"\"Saved, but this session still shows the previous value. A higher-priority setting may be overriding it, or the session hasn't picked the change up yet.\"","chinese":"\"已保存，但此会话仍显示旧值。可能被更高优先级的设置覆盖，或会话尚未获取更改。\"","context":"prop:component"},
        {"original":"\"Saved to your user settings, but this session still shows the previous value. A project or managed setting may be overriding it, or the session hasn't picked the change up yet.\"","chinese":"\"已保存到用户设置，但此会话仍显示旧值。可能被项目或托管设置覆盖，或会话尚未获取更改。\"","context":"prop:component"},
        {"original":"`Switched to ([^,\"'`]{1,60}?)`","chinese":"`已切换到 $1`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":5},
        {"original":"`The change may not be saved: ([^,\"'`]{1,60}?)`","chinese":"`修改可能未保存：$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":2},
        {"original":"`Thought for ([^,\"'`]{1,60}?)s`","chinese":"`思考了 $1 秒`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        {"original":"`The file is too large to read at once \\(([^,\"'`]{1,60}?)\\)\\.`","chinese":"`文件太大，无法一次读取（$1）。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        {"original":"`Remove this hook from ([^,\"'`]{1,60}?) settings\\?`","chinese":"`从 $1 设置中移除此钩子？`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:confirmText","hits":1},
        {"original":"`Now using browser \"([^,\"'`]{1,60}?)\" for Chrome actions\\.`","chinese":"`Chrome 操作现使用浏览器 \"$1\"。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        {"original":"`Couldn't switch browser: ([^,\"'`]{1,60}?)`","chinese":"`无法切换浏览器：$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1},
        {"original":"\"Try it\"","chinese":"\"试试看\"","context":"prop:action"},
        {"original":"\"Sign in\"","chinese":"\"登录\"","context":"prop:signInLabel"},
        {"original":"\"No output\"","chinese":"\"暂无输出\"","context":"prop:word"},
        {"original":"\"Deny rule\"","chinese":"\"拒绝规则\"","context":"prop:words"},
        {"original":"\"Open file\"","chinese":"\"打开文件\"","context":"prop:children"},
        {"original":"\"Ungrouped\"","chinese":"\"未分组\"","context":"prop:label"},
        {"original":"\"Sending now.\"","chinese":"\"正在发送。\"","context":"prop:send"},
        {"original":"\"Enter a name\"","chinese":"\"请输入名称\"","context":"prop:empty"},
        {"original":"\"Accept edits\"","chinese":"\"接受修改\"","context":"prop:label"},
        {"original":"\"Sign in again\"","chinese":"\"重新登录\"","context":"prop:signInLabel"},
        {"original":"\"Reload window\"","chinese":"\"重新加载窗口\"","context":"prop:action"},
        {"original":"\"Open claude.ai\"","chinese":"\"打开 claude.ai\"","context":"prop:button"},
        {"original":"\"Open first file\"","chinese":"\"打开第一个文件\"","context":"prop:children"},
        {"original":"\"Invalid protocol\"","chinese":"\"无效协议\"","context":"prop:note"},
        {"original":"\"Message removed.\"","chinese":"\"消息已移除。\"","context":"prop:remove"},
        {"original":"\"Reported, thanks\"","chinese":"\"已上报，谢谢\"","context":"prop:component"},
        {"original":"\"Server overloaded\"","chinese":"\"服务器过载\"","context":"prop:words"},
        {"original":"\"This project only\"","chinese":"\"仅此项目\"","context":"prop:help"},
        {"original":"\"All your projects\"","chinese":"\"所有项目\"","context":"prop:help"},
        {"original":"\"Turn off new look\"","chinese":"\"关闭新界面\"","context":"prop:label"},
        {"original":"\"Invalid URL format\"","chinese":"\"URL 格式无效\"","context":"prop:note"},
        {"original":"\"Resolve in Terminal\"","chinese":"\"在终端中解决\"","context":"prop:button"},
        {"original":"\"Open session to fix\"","chinese":"\"打开会话以修复\"","context":"prop:fixLabel"},
        {"original":"\"Shell command failed\"","chinese":"\"Shell 命令失败\"","context":"prop:failed"},
        {"original":"\"Enter the instructions\"","chinese":"\"请输入指令\"","context":"prop:empty"},
        {"original":"\"Picture cannot be drawn\"","chinese":"\"无法绘制图片\"","context":"prop:failed"},
        {"original":"\"Switch back in Settings\"","chinese":"\"在设置中切回\"","context":"prop:action"},
        {"original":"\"Open extension settings\"","chinese":"\"打开扩展设置\"","context":"prop:description"},
        {"original":"\"Dismiss settings warning\"","chinese":"\"忽略设置警告\"","context":"prop:closeTooltip"},
        {"original":"\"No answer from the server\"","chinese":"\"服务器无响应\"","context":"prop:words"},
        {"original":"\"Waiting for your permission\"","chinese":"\"等待你的授权\"","context":"prop:waiting"},
        {"original":"\"Cloud gateway session expired.\"","chinese":"\"云端网关会话已过期。\"","context":"prop:sentence"},
        {"original":"\"Message moved to the message box.\"","chinese":"\"消息已移至输入框。\"","context":"prop:edit"},
        {"original":"\"Denies actions that need approval\"","chinese":"\"拒绝需要批准的操作\"","context":"prop:description"},
        {"original":"\"Not signed in to the Cloud gateway.\"","chinese":"\"未登录云端网关。\"","context":"prop:sentence"},
        {"original":"\"Signed in. Send your message again.\"","chinese":"\"已登录。请重新发送你的消息。\"","context":"prop:sentence"},
        {"original":"\"Asks before edits and most commands\"","chinese":"\"修改和大多数命令执行前询问\"","context":"prop:description"},
        {"original":"\"Explores and presents a plan before editing\"","chinese":"\"修改前先探索并提出计划\"","context":"prop:description"},
        {"original":"\"Runs even dangerous commands without asking\"","chinese":"\"不加询问地运行甚至危险的命令\"","context":"prop:description"},
        {"original":"\"Optional. One line about what the style does\"","chinese":"\"可选。一句话描述此样式的用途\"","context":"prop:help"},
        {"original":"\"Edits and deletes project files without asking\"","chinese":"\"不加询问地编辑和删除项目文件\"","context":"prop:description"},
        {"original":"\"Integers must be within the safe integer range.\"","chinese":"\"整数必须在安全整数范围内。\"","context":"prop:note"},
        {"original":"\"Shows in the Output styles menu and becomes the file name\"","chinese":"\"显示在输出样式菜单中，并作为文件名\"","context":"prop:help"},
        {"original":"\"Runs what it judges lower-risk, blocks the rest, rarely asks\"","chinese":"\"运行它判断为较低风险的操作，阻止其余操作，很少询问\"","context":"prop:description"},
        {"original":"\"Added to Claude's system prompt whenever this style is active\"","chinese":"\"此样式启用时会添加到 Claude 的系统提示词中\"","context":"prop:help"},
        {"original":"\"That doesn't look like the full code. Copy all of it, including the # in the middle.\"","chinese":"\"这似乎不是完整授权码。请复制全部内容，包括中间的 #。\"","context":"prop:problem"},
        {"original":"\"That's the address of a page, not the code. Open the URL above in your browser, and paste the code it shows.\"","chinese":"\"这是页面地址，不是授权码。请在浏览器中打开上方 URL，并粘贴其显示的授权码。\"","context":"prop:problem"},
        {"original":"\"That code looks like it's from another sign-in attempt. Open the URL above in your browser, and paste the code it shows.\"","chinese":"\"此授权码似乎来自另一次登录尝试。请在浏览器中打开上方 URL，并粘贴其显示的授权码。\"","context":"prop:problem"},
        {"original":"\"That's a web address, not the code. If it's a sign-in link, open it in your browser. If a page then shows a code, paste it here.\"","chinese":"\"这是网址，不是授权码。如果是登录链接，请在浏览器中打开。如果页面随后显示授权码，请粘贴到这里。\"","context":"prop:problem"},
        {"original":"\"That looks like a verification code. Enter it in your browser, on the page that asks for it. If a page then shows a longer code, paste it here.\"","chinese":"\"这似乎是验证码。请在浏览器中要求输入它的页面输入。如果页面随后显示更长的授权码，请粘贴到这里。\"","context":"prop:problem"},
        {"original":"\"Open the mode menu and choose Accept edits. Shift+Tab in the message box switches modes too. Then send a prompt and watch Claude edit without stopping.\"","chinese":"\"打开模式菜单并选择接受修改。输入框中按 Shift+Tab 也可切换模式。然后发送提示，看 Claude 不停顿地完成修改。\"","context":"prop:description"},
        {"original":"([^,\\]\\[]+),\"in \",([^,\\]\\[]+)","chinese":"$1,\"位于 \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"\"Resets \",([^,\\]\\[]+),\", \"","chinese":"\"重置 \",$1,\"，\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"Show more\"","chinese":"\"显示更多\"","context":"neutral"},
        {"original":"\"Text of\"","chinese":"\"文本：\"","context":"prop:aria-label"},
        {"original":"\"New file\"","chinese":"\"新建文件\"","context":"prop:aria-label"},
        {"original":"\"Stopped: \"","chinese":"\"已停止：\"","context":"prop:aria-label"},
        {"original":"\"not loaded\"","chinese":"\"未加载\"","context":"prop:title"},
        {"original":"\"more removed\"","chinese":"\"项已移除\"","context":"prop:aria-label"},
        {"original":"\"Not applied: \"","chinese":"\"未应用：\"","context":"prop:aria-label"},
        {"original":"\"SECURITY WARNING\"","chinese":"\"安全警告\"","context":"prop:DELIVERED"},
        {"original":"\"The list was not read.\"","chinese":"\"列表未读取。\"","context":"prop:component"},
        {"original":"\"Claude Code did not answer in time.\"","chinese":"\"Claude Code 未及时响应。\"","context":"prop:component"},
        {"original":"\"Move up\"","chinese":"\"上移\"","context":"prop:label"},
        {"original":"\"Built-in\"","chinese":"\"内置\"","context":"prop:title"},
        {"original":"\"Move down\"","chinese":"\"下移\"","context":"prop:label"},
        {"original":"\"Select text in a reply first.\"","chinese":"\"请先选中回复中的文本。\"","context":"prop:showNotification"},
        {"original":"\"Hold Shift while dragging to drop files into Claude Code\"","chinese":"\"拖拽时按住 Shift 可将文件放入 Claude Code\"","context":"prop:showNotification"},
        {"original":"\"Session\"","chinese":"\"会话\"","context":"prop:children"},
        {"original":", \\$\\{([^}]+)\\} web search","chinese":"，${$1} 次网页搜索","regex":true,"flags":"g"},
        {"original":"\" (1M)\"","chinese":"\"（1M）\"","context":"neutral"},
        {"original":"\"(MCP)\"","chinese":"\"（MCP）\"","context":"neutral"},
        {"original":"\"Task ID\"","chinese":"\"任务 ID\"","context":"neutral"},
        {"original":"\"Not run\"","chinese":"\"未运行\"","context":"neutral"},
        {"original":"\"ISO date\"","chinese":"\"ISO 日期\"","context":"neutral"},
        {"original":"\"In place\"","chinese":"\"就地\"","context":"neutral"},
        {"original":"\"MCP task\"","chinese":"\"MCP 任务\"","context":"neutral"},
        {"original":"\"Down, Up\"","chinese":"\"下、上\"","context":"neutral"},
        {"original":"\"Mind map\"","chinese":"\"思维导图\"","context":"neutral"},
        {"original":"\"XY chart\"","chinese":"\"XY 图\"","context":"neutral"},
        {"original":"\"New group\"","chinese":"\"新建分组\"","context":"neutral"},
        {"original":"\"Task type\"","chinese":"\"任务类型\"","context":"neutral"},
        {"original":"\"Tool uses\"","chinese":"\"工具调用次数\"","context":"neutral"},
        {"original":"\"Show less\"","chinese":"\"收起\"","context":"neutral"},
        {"original":"\"No answer\"","chinese":"\"无回答\"","context":"neutral"},
        {"original":"\"Run tests\"","chinese":"\"运行测试\"","context":"neutral"},
        {"original":"\"Read task\"","chinese":"\"读取任务\"","context":"neutral"},
        {"original":"\"Stop task\"","chinese":"\"停止任务\"","context":"neutral"},
        {"original":"\"Plan mode\"","chinese":"\"计划模式\"","context":"neutral"},
        {"original":"\"Name only\"","chinese":"\"仅名称\"","context":"neutral"},
        {"original":"\"User only\"","chinese":"\"仅用户\"","context":"neutral"},
        {"original":"\"Pie chart\"","chinese":"\"饼图\"","context":"neutral"},
        {"original":"\"Git graph\"","chinese":"\"Git 图\"","context":"neutral"},
        {"original":"\"List files\"","chinese":"\"列出文件\"","context":"neutral"},
        {"original":"\"List tasks\"","chinese":"\"列出任务\"","context":"neutral"},
        {"original":"\"C4 diagram\"","chinese":"\"C4 图\"","context":"neutral"},
        {"original":"\"Tool use ID\"","chinese":"\"工具调用 ID\"","context":"neutral"},
        {"original":"\"Output file\"","chinese":"\"输出文件\"","context":"neutral"},
        {"original":"\"Show folder\"","chinese":"\"显示文件夹\"","context":"neutral"},
        {"original":"\"Fable limit\"","chinese":"\"Fable 限额\"","context":"neutral"},
        {"original":"\"Not applied\"","chinese":"\"未应用\"","context":"neutral"},
        {"original":"\"All matches\"","chinese":"\"所有匹配\"","context":"neutral"},
        {"original":"\"In progress\"","chinese":"\"进行中\"","context":"neutral"},
        {"original":"\"Create task\"","chinese":"\"创建任务\"","context":"neutral"},
        {"original":"\"Update task\"","chinese":"\"更新任务\"","context":"neutral"},
        {"original":"\"Needs input\"","chinese":"\"需要输入\"","context":"neutral"},
        {"original":"\"You, queued\"","chinese":"\"你，已排队\"","context":"neutral"},
        {"original":"\"Script file\"","chinese":"\"脚本文件\"","context":"neutral"},
        {"original":"\"Show output\"","chinese":"\"显示输出\"","context":"neutral"},
        {"original":"\"Gantt chart\"","chinese":"\"甘特图\"","context":"neutral"},
        {"original":"\"A hook says:\"","chinese":"\"某个钩子说：\"","context":"neutral"},
        {"original":"\"ISO datetime\"","chinese":"\"ISO 日期时间\"","context":"neutral"},
        {"original":"\"Loop woke up\"","chinese":"\"循环已唤醒\"","context":"neutral"},
        {"original":"\"Fast mode ON\"","chinese":"\"快速模式已开启\"","context":"neutral"},
        {"original":"\"Files differ\"","chinese":"\"文件有差异\"","context":"neutral"},
        {"original":"\"Safety check\"","chinese":"\"安全检查\"","context":"neutral"},
        {"original":"\"Write failed\"","chinese":"\"写入失败\"","context":"neutral"},
        {"original":"\"Update todos\"","chinese":"\"更新待办\"","context":"neutral"},
        {"original":"\"Search tools\"","chinese":"\"搜索工具\"","context":"neutral"},
        {"original":"\"Your message\"","chinese":"\"你的消息\"","context":"neutral"},
        {"original":"\"Not much yet\"","chinese":"\"暂时还不多\"","context":"neutral"},
        {"original":"\"Tell us more\"","chinese":"\"告诉我们更多\"","context":"neutral"},
        {"original":"\"Session type\"","chinese":"\"会话类型\"","context":"neutral"},
        {"original":"\"User journey\"","chinese":"\"用户旅程\"","context":"neutral"},
        {"original":"\"Kanban board\"","chinese":"\"看板\"","context":"neutral"},
        {"original":"\"Stream closed\"","chinese":"\"流已关闭\"","context":"neutral"},
        {"original":"\"Duration (ms)\"","chinese":"\"时长 (ms)\"","context":"neutral"},
        {"original":"\"Set model to \"","chinese":"\"模型设为 \"","context":"neutral"},
        {"original":"\"Exit code 124\"","chinese":"\"退出码 124\"","context":"neutral"},
        {"original":"\"Exit code 137\"","chinese":"\"退出码 137\"","context":"neutral"},
        {"original":"\"Exit code 139\"","chinese":"\"退出码 139\"","context":"neutral"},
        {"original":"\"Exit code 143\"","chinese":"\"退出码 143\"","context":"neutral"},
        {"original":"\"Exit code 144\"","chinese":"\"退出码 144\"","context":"neutral"},
        {"original":"\"Read the diff\"","chinese":"\"阅读 diff\"","context":"neutral"},
        {"original":"\"Read resource\"","chinese":"\"读取资源\"","context":"neutral"},
        {"original":"\"Something new\"","chinese":"\"来点新东西\"","context":"neutral"},
        {"original":"\"Submit answer\"","chinese":"\"提交回答\"","context":"neutral"},
        {"original":"\"Usage credits\"","chinese":"\"用量额度\"","context":"neutral"},
        {"original":"\"Run workflows\"","chinese":"\"运行工作流\"","context":"neutral"},
        {"original":"\"Class diagram\"","chinese":"\"类图\"","context":"neutral"},
        {"original":"\"State diagram\"","chinese":"\"状态图\"","context":"neutral"},
        {"original":"\"Block diagram\"","chinese":"\"框图\"","context":"neutral"},
        {"original":"\"Cycle detected\"","chinese":"\"检测到循环\"","context":"neutral"},
        {"original":"\"Monitor event:\"","chinese":"\"监控事件：\"","context":"neutral"},
        {"original":"\"Command caveat\"","chinese":"\"命令注意事项\"","context":"neutral"},
        {"original":"\"Kept model as \"","chinese":"\"模型保持为 \"","context":"neutral"},
        {"original":"\"List schedules\"","chinese":"\"列出计划任务\"","context":"neutral"},
        {"original":"\"List resources\"","chinese":"\"列出资源\"","context":"neutral"},
        {"original":"\"Network access\"","chinese":"\"网络访问\"","context":"neutral"},
        {"original":"\"Compact queued\"","chinese":"\"压缩已排队\"","context":"neutral"},
        {"original":"\"Something else\"","chinese":"\"其他\"","context":"neutral"},
        {"original":"\"Open it anyway\"","chinese":"\"仍要打开\"","context":"neutral"},
        {"original":"\"Working folder\"","chinese":"\"工作文件夹\"","context":"neutral"},
        {"original":"\"Quadrant chart\"","chinese":"\"象限图\"","context":"neutral"},
        {"original":"\"Sankey diagram\"","chinese":"\"桑基图\"","context":"neutral"},
        {"original":"\"Click to expand\"","chinese":"\"点击展开\"","context":"neutral"},
        {"original":"\"Current model: \"","chinese":"\"当前模型：\"","context":"neutral"},
        {"original":"\"Context cleared\"","chinese":"\"上下文已清除\"","context":"neutral"},
        {"original":"\"No live channel\"","chinese":"\"没有活动频道\"","context":"neutral"},
        {"original":"\"Write succeeded\"","chinese":"\"写入成功\"","context":"neutral"},
        {"original":"\"Cancel schedule\"","chinese":"\"取消计划\"","context":"neutral"},
        {"original":"\"Schedule wakeup\"","chinese":"\"定时唤醒\"","context":"neutral"},
        {"original":"\"Send to project\"","chinese":"\"发送到项目\"","context":"neutral"},
        {"original":"\"Message queued.\"","chinese":"\"消息已排队。\"","context":"neutral"},
        {"original":"\"Side question: \"","chinese":"\"侧边提问：\"","context":"neutral"},
        {"original":"\"Open transcript\"","chinese":"\"打开对话记录\"","context":"neutral"},
        {"original":"\"Waiting for you\"","chinese":"\"等待你\"","context":"neutral"},
        {"original":"\"CLAUDE.md files\"","chinese":"\"CLAUDE.md 文件\"","context":"neutral"},
        {"original":"\"Hide tool calls\"","chinese":"\"隐藏工具调用\"","context":"neutral"},
        {"original":"\"What went well?\"","chinese":"\"哪些做得好？\"","context":"neutral"},
        {"original":"\"Your directive: \"","chinese":"\"你的指令：\"","context":"neutral"},
        {"original":"\"Teammate message\"","chinese":"\"队友消息\"","context":"neutral"},
        {"original":"\"Command failed: \"","chinese":"\"命令失败：\"","context":"neutral"},
        {"original":"\"No matches found\"","chinese":"\"未找到匹配\"","context":"neutral"},
        {"original":"\"Claude, thinking\"","chinese":"\"Claude，思考中\"","context":"neutral"},
        {"original":"\"Send without one\"","chinese":"\"不带它发送\"","context":"neutral"},
        {"original":"\"Open here anyway\"","chinese":"\"仍在此处打开\"","context":"neutral"},
        {"original":"\"Nothing changed.\"","chinese":"\"没有任何更改。\"","context":"neutral"},
        {"original":"\"Sequence diagram\"","chinese":"\"时序图\"","context":"neutral"},
        {"original":"\"Autonomous prompt\"","chinese":"\"自主提示词\"","context":"neutral"},
        {"original":"\"Couldn't display \"","chinese":"\"无法显示 \"","context":"neutral"},
        {"original":"\"Couldn't exclude \"","chinese":"\"无法排除 \"","context":"neutral"},
        {"original":"\"Expected a string\"","chinese":"\"应为字符串\"","context":"neutral"},
        {"original":"\"Check for changes\"","chinese":"\"检查更改\"","context":"neutral"},
        {"original":"\"Run in background\"","chinese":"\"在后台运行\"","context":"neutral"},
        {"original":"\"Your last session\"","chinese":"\"你的上个会话\"","context":"neutral"},
        {"original":"\"MCP server policy\"","chinese":"\"MCP 服务器策略\"","context":"neutral"},
        {"original":"\"Messaging address\"","chinese":"\"消息地址\"","context":"neutral"},
        {"original":"\"Back in plan mode\"","chinese":"\"回到计划模式\"","context":"neutral"},
        {"original":"\"Remove from queue\"","chinese":"\"从队列移除\"","context":"neutral"},
        {"original":"\"Failure scenario:\"","chinese":"\"失败场景：\"","context":"neutral"},
        {"original":"\"Expected substring\"","chinese":"\"应为子串\"","context":"neutral"},
        {"original":"\"The previous model\"","chinese":"\"之前的模型\"","context":"neutral"},
        {"original":"\"MCP polling update\"","chinese":"\"MCP 轮询更新\"","context":"neutral"},
        {"original":"\"Prompt is too long\"","chinese":"\"提示词过长\"","context":"neutral"},
        {"original":"\"Continue in a copy\"","chinese":"\"在副本中继续\"","context":"neutral"},
        {"original":"\"Index out of range\"","chinese":"\"索引超出范围\"","context":"neutral"},
        {"original":"\"Out of range index\"","chinese":"\"索引越界\"","context":"neutral"},
        {"original":"\"Invalid code point\"","chinese":"\"无效码点\"","context":"neutral"},
        {"original":"\"Expected character\"","chinese":"\"应为字符\"","context":"neutral"},
        {"original":"\"Condition is false\"","chinese":"\"条件为假\"","context":"neutral"},
        {"original":"\"Matches this path.\"","chinese":"\"匹配此路径。\"","context":"neutral"},
        {"original":"\"Claude is working.\"","chinese":"\"Claude 正在工作中。\"","context":"neutral"},
        {"original":"\"In editor settings\"","chinese":"\"在编辑器设置中\"","context":"neutral"},
        {"original":"\"Extension settings\"","chinese":"\"扩展设置\"","context":"neutral"},
        {"original":"\"Hidden by a plugin\"","chinese":"\"被插件隐藏\"","context":"neutral"},
        {"original":"\"Back to reference \"","chinese":"\"回到引用 \"","context":"neutral"},
        {"original":"\"Out-of-order effect\"","chinese":"\"乱序副作用\"","context":"neutral"},
        {"original":"\"Background command \"","chinese":"\"后台命令 \"","context":"neutral"},
        {"original":"\"MCP resource update\"","chinese":"\"MCP 资源更新\"","context":"neutral"},
        {"original":"\"The user answered: \"","chinese":"\"用户已回答：\"","context":"neutral"},
        {"original":"\"Sender not recorded\"","chinese":"\"发送者未记录\"","context":"neutral"},
        {"original":"\"Requirement diagram\"","chinese":"\"需求图\"","context":"neutral"},
        {"original":"\"Monaco did not load:\"","chinese":"\"Monaco 加载失败：\"","context":"neutral"},
        {"original":"\"BigInt not supported\"","chinese":"\"不支持 BigInt\"","context":"neutral"},
        {"original":"\"The check timed out.\"","chinese":"\"检查超时。\"","context":"neutral"},
        {"original":"\"The user responded: \"","chinese":"\"用户已回应：\"","context":"neutral"},
        {"original":"\"Read resource folder\"","chinese":"\"读取资源文件夹\"","context":"neutral"},
        {"original":"\"Starting Claude Code\"","chinese":"\"正在启动 Claude Code\"","context":"neutral"},
        {"original":"\"Autocomplete or chat\"","chinese":"\"自动补全或对话\"","context":"neutral"},
        {"original":"\"Design system access\"","chinese":"\"设计系统访问\"","context":"neutral"},
        {"original":"\"Matches this command.\"","chinese":"\"匹配此命令。\"","context":"neutral"},
        {"original":"\"Ready for your input.\"","chinese":"\"等待你的输入。\"","context":"neutral"},
        {"original":"\"Starting Claude Code.\"","chinese":"\"正在启动 Claude Code。\"","context":"neutral"},
        {"original":"\"Does this look right?\"","chinese":"\"这看起来对吗？\"","context":"neutral"},
        {"original":"\"Picture not drawn yet\"","chinese":"\"图表尚未绘制\"","context":"neutral"},
        {"original":"\"Above the message box\"","chinese":"\"输入框上方\"","context":"neutral"},
        {"original":"\"End of comment missing\"","chinese":"\"缺少注释结尾\"","context":"neutral"},
        {"original":"\"Waiting for permission\"","chinese":"\"等待授权\"","context":"neutral"},
        {"original":"\"User rejected tool use\"","chinese":"\"用户拒绝了工具调用\"","context":"neutral"},
        {"original":"\"No response requested.\"","chinese":"\"无需回复。\"","context":"neutral"},
        {"original":"\"Scheduled task started\"","chinese":"\"计划任务已启动\"","context":"neutral"},
        {"original":"\"Error processing file:\"","chinese":"\"处理文件出错：\"","context":"neutral"},
        {"original":"\"Couldn't show the plan\"","chinese":"\"无法显示计划\"","context":"neutral"},
        {"original":"\"Running start-up hooks\"","chinese":"\"正在运行启动钩子\"","context":"neutral"},
        {"original":"\"Agents, still learning\"","chinese":"\"智能体，仍在学习\"","context":"neutral"},
        {"original":"\"Report unwanted prompt\"","chinese":"\"举报不良提示\"","context":"neutral"},
        {"original":"\"Yes, and use auto mode\"","chinese":"\"是，并使用自动模式\"","context":"neutral"},
        {"original":"\"It couldn't be loaded.\"","chinese":"\"无法加载。\"","context":"neutral"},
        {"original":"\"Failed to typeset math:\"","chinese":"\"数学排版失败：\"","context":"neutral"},
        {"original":"\"Waiting for your answer\"","chinese":"\"等待你的回答\"","context":"neutral"},
        {"original":"\"Waiting for your review\"","chinese":"\"等待你的审查\"","context":"neutral"},
        {"original":"\"A message arrived from \"","chinese":"\"收到来自以下位置的消息：\"","context":"neutral"},
        {"original":"\"Terminal command output\"","chinese":"\"终端命令输出\"","context":"neutral"},
        {"original":"\"Moved to the background\"","chinese":"\"已转入后台\"","context":"neutral"},
        {"original":"\"Blocked by the sandbox:\"","chinese":"\"被沙盒阻止：\"","context":"neutral"},
        {"original":"\"Read the commit history\"","chinese":"\"阅读提交历史\"","context":"neutral"},
        {"original":"\"Running start-up hooks.\"","chinese":"\"正在运行启动钩子。\"","context":"neutral"},
        {"original":"\"What does this code do?\"","chinese":"\"这段代码是做什么的？\"","context":"neutral"},
        {"original":"\"Built into Claude Code.\"","chinese":"\"内置于 Claude Code。\"","context":"neutral"},
        {"original":"\"Version, model, servers\"","chinese":"\"版本、模型、服务器\"","context":"neutral"},
        {"original":"\"The command wasn't run.\"","chinese":"\"命令未运行。\"","context":"neutral"},
        {"original":"\"Managed with its plugin\"","chinese":"\"由其插件管理\"","context":"neutral"},
        {"original":"\"Close the dialog first.\"","chinese":"\"请先关闭对话框。\"","context":"neutral"},
        {"original":"\"Signal listener(s) threw\"","chinese":"\"信号监听器抛出异常\"","context":"neutral"},
        {"original":"\"Failed to resume session\"","chinese":"\"恢复会话失败\"","context":"neutral"},
        {"original":"\"Remote Control disabled.\"","chinese":"\"远程控制已停用。\"","context":"neutral"},
        {"original":"\"Compacting conversation.\"","chinese":"\"正在压缩对话。\"","context":"neutral"},
        {"original":"\"Agents, very comfortable\"","chinese":"\"智能体，非常熟练\"","context":"neutral"},
        {"original":"\"Server name is required.\"","chinese":"\"服务器名称是必填项。\"","context":"neutral"},
        {"original":"\"Arguments (one per line)\"","chinese":"\"参数（每行一个）\"","context":"neutral"},
        {"original":"\"Switch to this style now\"","chinese":"\"立即切换到此样式\"","context":"neutral"},
        {"original":"\"This plugin is still on.\"","chinese":"\"此插件仍然开启。\"","context":"neutral"},
        {"original":"\"Built-in, changed by you\"","chinese":"\"内置，已被你修改\"","context":"neutral"},
        {"original":"\"Answer first, then send.\"","chinese":"\"先回答，再发送。\"","context":"neutral"},
        {"original":"\"Your answer did not apply\"","chinese":"\"你的回答未生效\"","context":"neutral"},
        {"original":"\"Pause typing, then answer\"","chinese":"\"暂停输入，然后回答\"","context":"neutral"},
        {"original":"\"Argument must be a Buffer\"","chinese":"\"参数必须是 Buffer\"","context":"neutral"},
        {"original":"\"Started in the background\"","chinese":"\"已在后台启动\"","context":"neutral"},
        {"original":"\"The check was overloaded.\"","chinese":"\"检查服务过载。\"","context":"neutral"},
        {"original":"\"This is a sensitive file.\"","chinese":"\"这是敏感文件。\"","context":"neutral"},
        {"original":"\"Just create a sample file\"","chinese":"\"直接创建示例文件\"","context":"neutral"},
        {"original":"\"Picture too heavy to draw\"","chinese":"\"图表过大，无法绘制\"","context":"neutral"},
        {"original":"\"You can type at any time.\"","chinese":"\"你可以随时输入。\"","context":"neutral"},
        {"original":"\"Working in the background\"","chinese":"\"正在后台工作\"","context":"neutral"},
        {"original":"\"One browser is connected:\"","chinese":"\"已连接一个浏览器：\"","context":"neutral"},
        {"original":"\"Click to give that answer\"","chinese":"\"点击提交该回答\"","context":"neutral"},
        {"original":"\"Built-in, needs attention\"","chinese":"\"内置，需要关注\"","context":"neutral"},
        {"original":"\"Answer the request first.\"","chinese":"\"请先处理该请求。\"","context":"neutral"},
        {"original":"\"Shell command interrupted\"","chinese":"\"Shell 命令被中断\"","context":"neutral"},
        {"original":"\"Couldn't open this session\"","chinese":"\"无法打开此会话\"","context":"neutral"},
        {"original":"\"Code rewind completed, but\"","chinese":"\"代码回滚已完成，但\"","context":"neutral"},
        {"original":"\"Yes, and auto-accept edits\"","chinese":"\"是，并自动接受修改\"","context":"neutral"},
        {"original":"\"Run fewer sessions at once\"","chinese":"\"同时运行更少的会话\"","context":"neutral"},
        {"original":"\"Name for the spawned agent.\"","chinese":"\"派生智能体的名称。\"","context":"neutral"},
        {"original":"\"You've hit your spend limit\"","chinese":"\"你已达到消费限额\"","context":"neutral"},
        {"original":"\"The check was rate limited.\"","chinese":"\"检查被限流。\"","context":"neutral"},
        {"original":"\"What are you starting with?\"","chinese":"\"你想从什么开始？\"","context":"neutral"},
        {"original":"\"Remote Control server mount\"","chinese":"\"远程控制服务器挂载\"","context":"neutral"},
        {"original":"\"See what fills your context\"","chinese":"\"查看上下文的占用来源\"","context":"neutral"},
        {"original":"\"Set in the skill's own file\"","chinese":"\"在技能自己的文件中设置\"","context":"neutral"},
        {"original":"\"Entity relationship diagram\"","chinese":"\"实体关系图\"","context":"neutral"},
        {"original":"\"Couldn't switch to plan mode\"","chinese":"\"无法切换到计划模式\"","context":"neutral"},
        {"original":"\"This bookmark can't be saved\"","chinese":"\"无法保存此收藏\"","context":"neutral"},
        {"original":"\"No assistant message to copy\"","chinese":"\"没有可复制的助手消息\"","context":"neutral"},
        {"original":"\"Compact before you step away\"","chinese":"\"离开前先压缩\"","context":"neutral"},
        {"original":"\"Save workflows for big tasks\"","chinese":"\"为大任务保存工作流\"","context":"neutral"},
        {"original":"\"Its files aren't downloaded.\"","chinese":"\"其文件未下载。\"","context":"neutral"},
        {"original":"\"Ask an admin if you need it.\"","chinese":"\"如需使用请联系管理员。\"","context":"neutral"},
        {"original":"\"Read a key that holds nothing\"","chinese":"\"读取了空的键\"","context":"neutral"},
        {"original":"\"Terminal command error output\"","chinese":"\"终端命令错误输出\"","context":"neutral"},
        {"original":"\"Removed 1 invisible character\"","chinese":"\"已移除 1 个不可见字符\"","context":"neutral"},
        {"original":"\"The check had a server error.\"","chinese":"\"检查遇到服务器错误。\"","context":"neutral"},
        {"original":"\"There is nothing to fork yet.\"","chinese":"\"还没有可复刻的内容。\"","context":"neutral"},
        {"original":"\"So far, how have you used AI?\"","chinese":"\"到目前为止你如何使用 AI？\"","context":"neutral"},
        {"original":"\"Its hooks couldn't be loaded.\"","chinese":"\"无法加载其钩子。\"","context":"neutral"},
        {"original":"\"Buy usage credits on claude.ai\"","chinese":"\"在 claude.ai 购买用量额度\"","context":"neutral"},
        {"original":"\"Tool permission request failed\"","chinese":"\"工具权限请求失败\"","context":"neutral"},
        {"original":"\"The coordinator sent a message\"","chinese":"\"协调者发来一条消息\"","context":"neutral"},
        {"original":"\"Expected `Fragment` in options\"","chinese":"\"选项中应为 `Fragment`\"","context":"neutral"},
        {"original":"\"Cannot parse `style` attribute\"","chinese":"\"无法解析 `style` 属性\"","context":"neutral"},
        {"original":"\"The URL must be of scheme file\"","chinese":"\"URL 必须是 file 协议\"","context":"neutral"},
        {"original":"\"Failed to load math rendering:\"","chinese":"\"数学渲染加载失败：\"","context":"neutral"},
        {"original":"\"The check lost its connection.\"","chinese":"\"检查失去连接。\"","context":"neutral"},
        {"original":"\"A Read rule matches this path.\"","chinese":"\"一条读取规则匹配此路径。\"","context":"neutral"},
        {"original":"\"Session ended before an answer\"","chinese":"\"会话在回答前已结束\"","context":"neutral"},
        {"original":"\"Running UserPromptSubmit hooks\"","chinese":"\"正在运行 UserPromptSubmit 钩子\"","context":"neutral"},
        {"original":"\"Save max effort for hard tasks\"","chinese":"\"把最高强度留给难任务\"","context":"neutral"},
        {"original":"\"Part of it may not be running.\"","chinese":"\"其中一部分可能未运行。\"","context":"neutral"},
        {"original":"\"This marketplace wasn't added.\"","chinese":"\"此市场源未添加。\"","context":"neutral"},
        {"original":"\"Open Claude in Chrome settings\"","chinese":"\"打开 Claude in Chrome 设置\"","context":"neutral"},
        {"original":"\"First argument must be a string\"","chinese":"\"第一个参数必须是字符串\"","context":"neutral"},
        {"original":"\"Base directory for this skill: \"","chinese":"\"此技能的基准目录：\"","context":"neutral"},
        {"original":"\"The check had no usable answer.\"","chinese":"\"检查没有返回可用结果。\"","context":"neutral"},
        {"original":"\"Running UserPromptSubmit hooks.\"","chinese":"\"正在运行 UserPromptSubmit 钩子。\"","context":"neutral"},
        {"original":"\"Copying once the reply finishes\"","chinese":"\"回复完成后即复制\"","context":"neutral"},
        {"original":"\"A description can't contain ---\"","chinese":"\"描述不能包含 ---\"","context":"neutral"},
        {"original":"\"Include the coding instructions\"","chinese":"\"包含编码指令\"","context":"neutral"},
        {"original":"\"Its source couldn't be reached.\"","chinese":"\"无法访问其来源。\"","context":"neutral"},
        {"original":"\"Read an index that holds nothing\"","chinese":"\"读取了空的索引\"","context":"neutral"},
        {"original":"\"Invalid data URL format for file\"","chinese":"\"文件的 data URL 格式无效\"","context":"neutral"},
        {"original":"\"Always deliver was not turned on\"","chinese":"\"始终投递未开启\"","context":"neutral"},
        {"original":"\"Claude is asking you a question.\"","chinese":"\"Claude 正在向你提问。\"","context":"neutral"},
        {"original":"\"Write a test for a recent change\"","chinese":"\"为最近的更改写一个测试\"","context":"neutral"},
        {"original":"\"Picture not shown in this editor\"","chinese":"\"此编辑器中不显示图表\"","context":"neutral"},
        {"original":"\"Press Up or Down first, or click\"","chinese":"\"先按上/下键，或点击\"","context":"neutral"},
        {"original":"\"Its source needs you to sign in.\"","chinese":"\"其来源需要你登录。\"","context":"neutral"},
        {"original":"\"Its bundle couldn't be unpacked.\"","chinese":"\"无法解包其安装包。\"","context":"neutral"},
        {"original":"\"Failed to get initial selection:\"","chinese":"\"获取初始选区失败：\"","context":"neutral"},
        {"original":"\"Answering your earlier questions:\"","chinese":"\"回答你之前的问题：\"","context":"neutral"},
        {"original":"\"Cloud session couldn't switch to \"","chinese":"\"云端会话无法切换到 \"","context":"neutral"},
        {"original":"\"This file configures Claude Code.\"","chinese":"\"此文件用于配置 Claude Code。\"","context":"neutral"},
        {"original":"\"Update or create a helpful README\"","chinese":"\"更新或创建一个实用的 README\"","context":"neutral"},
        {"original":"\"Choose one to work on with Claude\"","chinese":"\"选择一个与 Claude 一起做\"","context":"neutral"},
        {"original":"\"Start fresh when you switch tasks\"","chinese":"\"切换任务时从新会话开始\"","context":"neutral"},
        {"original":"\"Its plugin.json isn't valid JSON.\"","chinese":"\"其 plugin.json 不是有效 JSON。\"","context":"neutral"},
        {"original":"\"See the notice in the chat first.\"","chinese":"\"请先查看对话中的通知。\"","context":"neutral"},
        {"original":"\"Turned off in Claude Code settings\"","chinese":"\"已在 Claude Code 设置中关闭\"","context":"neutral"},
        {"original":"\"Its bundle couldn't be downloaded.\"","chinese":"\"无法下载其安装包。\"","context":"neutral"},
        {"original":"\"Its bundle's manifest isn't valid.\"","chinese":"\"其安装包的清单无效。\"","context":"neutral"},
        {"original":"\"None of its plugins are installed.\"","chinese":"\"它列出的插件均未安装。\"","context":"neutral"},
        {"original":"\"Failed to create the boot session:\"","chinese":"\"创建启动会话失败：\"","context":"neutral"},
        {"original":"\"Your questions have been answered: \"","chinese":"\"你的问题已被回答：\"","context":"neutral"},
        {"original":"\"Ask for narrower reads and searches\"","chinese":"\"要求更小范围的读取和搜索\"","context":"neutral"},
        {"original":"\"Failed to parse initial auth status\"","chinese":"\"解析初始认证状态失败\"","context":"neutral"},
        {"original":"\"String to replace not found in file.\"","chinese":"\"文件中未找到要替换的字符串。\"","context":"neutral"},
        {"original":"\"The window reloaded during plan mode\"","chinese":"\"计划模式期间窗口重新加载了\"","context":"neutral"},
        {"original":"\"Expected `jsx` in production options\"","chinese":"\"生产选项中应为 `jsx`\"","context":"neutral"},
        {"original":"\"Claude is waiting for your decision.\"","chinese":"\"Claude 正在等待你的决定。\"","context":"neutral"},
        {"original":"\"Not available for the selected model\"","chinese":"\"所选模型不支持\"","context":"neutral"},
        {"original":"\"Cannot create regex from empty string\"","chinese":"\"不能从空字符串创建正则\"","context":"neutral"},
        {"original":"\"Request usage credits from your admin\"","chinese":"\"向管理员申请用量额度\"","context":"neutral"},
        {"original":"\"Another Claude session sent a message\"","chinese":"\"另一个 Claude 会话发来消息\"","context":"neutral"},
        {"original":"\"Could not describe a skipped message:\"","chinese":"\"无法描述一条被跳过的消息：\"","context":"neutral"},
        {"original":"\"Your group's usage limit is set to $0\"","chinese":"\"你所在群组的用量限额被设为 $$0\"","context":"neutral"},
        {"original":"\"Trying to access beyond buffer length\"","chinese":"\"尝试访问超出缓冲区长度\"","context":"neutral"},
        {"original":"\"Expected `jsxs` in production options\"","chinese":"\"生产选项中应为 `jsxs`\"","context":"neutral"},
        {"original":"\"Check which models your subagents use\"","chinese":"\"检查你的子代理使用的模型\"","context":"neutral"},
        {"original":"\"Shell command permission check failed\"","chinese":"\"Shell 命令权限检查失败\"","context":"neutral"},
        {"original":"\"No conversation found with session ID:\"","chinese":"\"未找到该会话 ID 对应的对话：\"","context":"neutral"},
        {"original":"\"Attempt to write outside buffer bounds\"","chinese":"\"尝试写入缓冲区边界之外\"","context":"neutral"},
        {"original":"\"The user did not answer the questions.\"","chinese":"\"用户没有回答这些问题。\"","context":"neutral"},
        {"original":"\"Review sessions active over many hours\"","chinese":"\"审查运行数小时的会话\"","context":"neutral"},
        {"original":"\"Check your connection, then try again.\"","chinese":"\"检查网络连接后重试。\"","context":"neutral"},
        {"original":"\"Listed for Claude, and yours to invoke\"","chinese":"\"对 Claude 可见，可由你调用\"","context":"neutral"},
        {"original":"\"Set by a higher-priority configuration\"","chinese":"\"由更高优先级的配置设定\"","context":"neutral"},
        {"original":"\"Failed to read the session list again:\"","chinese":"\"再次读取会话列表失败：\"","context":"neutral"},
        {"original":"\"Couldn't rename the session. Try again.\"","chinese":"\"无法重命名会话。请重试。\"","context":"neutral"},
        {"original":"\"Yours to invoke; Claude does not see it\"","chinese":"\"由你调用；Claude 看不到它\"","context":"neutral"},
        {"original":"\"Switch to the default model and continue\"","chinese":"\"切换到默认模型并继续\"","context":"neutral"},
        {"original":"\"You can continue with a different model.\"","chinese":"\"你可以换一个模型继续。\"","context":"neutral"},
        {"original":"\"That message was already sent to Claude.\"","chinese":"\"该消息已发送给 Claude。\"","context":"neutral"},
        {"original":"\" Your sign-in may not have gone through.\"","chinese":"\" 你的登录可能没有完成。\"","context":"neutral"},
        {"original":"\"The reply is ready; run /copy to copy it\"","chinese":"\"回复已就绪；运行 /copy 复制\"","context":"neutral"},
        {"original":"\"It needs another version of Claude Code.\"","chinese":"\"它需要其他版本的 Claude Code。\"","context":"neutral"},
        {"original":"\"Try again, or copy the error to see why.\"","chinese":"\"重试，或复制错误查看原因。\"","context":"neutral"},
        {"original":"\"Read a part of the page that is not there\"","chinese":"\"读取了页面上不存在的部分\"","context":"neutral"},
        {"original":"\"From options set when the session started\"","chinese":"\"来自会话启动时的选项\"","context":"neutral"},
        {"original":"\"Buffer size must be a multiple of 16-bits\"","chinese":"\"缓冲区大小必须是 16 位的倍数\"","context":"neutral"},
        {"original":"\"Buffer size must be a multiple of 32-bits\"","chinese":"\"缓冲区大小必须是 32 位的倍数\"","context":"neutral"},
        {"original":"\"Buffer size must be a multiple of 64-bits\"","chinese":"\"缓冲区大小必须是 64 位的倍数\"","context":"neutral"},
        {"original":"\"Explore the codebase and suggest a change\"","chinese":"\"探索代码库并提出修改建议\"","context":"neutral"},
        {"original":"\"This tells Claude how much help to offer.\"","chinese":"\"这会告诉 Claude 提供多少帮助。\"","context":"neutral"},
        {"original":"\"This plugin's source couldn't be reached.\"","chinese":"\"无法访问此插件的来源。\"","context":"neutral"},
        {"original":"\"Read a code point past the end of the text\"","chinese":"\"读取了文本末尾之后的码点\"","context":"neutral"},
        {"original":"\"Can you refactor this into smaller pieces?\"","chinese":"\"能把它拆分成更小的部分吗？\"","context":"neutral"},
        {"original":"\"This bookmark couldn't be written to disk.\"","chinese":"\"此收藏无法写入磁盘。\"","context":"neutral"},
        {"original":"\"Already in plan mode. No plan written yet.\"","chinese":"\"已在计划模式。尚未写出计划。\"","context":"neutral"},
        {"original":"\"Failed to refresh MCP server command rows:\"","chinese":"\"刷新 MCP 服务器命令行失败：\"","context":"neutral"},
        {"original":"\"Headers (Header-Name: value, one per line)\"","chinese":"\"请求头（Header-Name: value，每行一个）\"","context":"neutral"},
        {"original":"\"Sign in to claude.ai to use voice dictation\"","chinese":"\"登录 claude.ai 以使用语音听写\"","context":"neutral"},
        {"original":"\"This plugin's marketplace couldn't be read.\"","chinese":"\"无法读取此插件的市场源。\"","context":"neutral"},
        {"original":"\"(Subagent completed but returned no output.)\"","chinese":"\"（子代理已完成但未返回输出。）\"","context":"neutral"},
        {"original":"\"Your seat type doesn't include usage credits\"","chinese":"\"你的席位类型不包含用量额度\"","context":"neutral"},
        {"original":"\"Expected function, string, or object as test\"","chinese":"\"测试应为函数、字符串或对象\"","context":"neutral"},
        {"original":"\"Read a match of a pattern that did not match\"","chinese":"\"读取了未匹配模式的匹配项\"","context":"neutral"},
        {"original":"\"Drawing cut: too many pictures in this panel\"","chinese":"\"绘制截断：此面板图片过多\"","context":"neutral"},
        {"original":"\"Make auto mode your default permission mode?\"","chinese":"\"将自动模式设为默认权限模式？\"","context":"neutral"},
        {"original":"\"Click ignored. Move to a button, then click.\"","chinese":"\"点击已忽略。请移到按钮上再点击。\"","context":"neutral"},
        {"original":"\"Its command wasn't run. Try again to see it.\"","chinese":"\"其命令未运行。重试以查看。\"","context":"neutral"},
        {"original":"\"Hidden from Claude and from the command list\"","chinese":"\"对 Claude 和命令列表隐藏\"","context":"neutral"},
        {"original":"\"Failed to parse the session list filter seed:\"","chinese":"\"解析会话列表筛选种子失败：\"","context":"neutral"},
        {"original":"\"How do you want to work with Claude at first?\"","chinese":"\"起初你想如何与 Claude 协作？\"","context":"neutral"},
        {"original":"\"Set by your organization in managed settings.\"","chinese":"\"由你的组织在托管设置中设定。\"","context":"neutral"},
        {"original":"\"Defined by a plugin; change it in the plugin.\"","chinese":"\"由插件定义；请在插件中修改。\"","context":"neutral"},
        {"original":"\"Sandboxing is not available on this platform.\"","chinese":"\"此平台不支持沙盒。\"","context":"neutral"},
        {"original":"\"A file it lists is outside the plugin folder.\"","chinese":"\"它列出的某个文件在插件文件夹之外。\"","context":"neutral"},
        {"original":"\"This plugin's command can't be accepted here.\"","chinese":"\"此处无法接受此插件的命令。\"","context":"neutral"},
        {"original":"\"Invalid string. Length must be a multiple of 4\"","chinese":"\"字符串无效。长度必须是 4 的倍数\"","context":"neutral"},
        {"original":"\"Attempt to access memory outside buffer bounds\"","chinese":"\"尝试访问缓冲区边界之外的内存\"","context":"neutral"},
        {"original":"\"Claude wants to exit plan mode. No plan found.\"","chinese":"\"Claude 想退出计划模式。未找到计划。\"","context":"neutral"},
        {"original":"\"In CLAUDE.md, remember that I always prefer...\"","chinese":"\"在 CLAUDE.md 中记住我总是偏好……\"","context":"neutral"},
        {"original":"\"Or describe something to build, change, or fix\"","chinese":"\"或描述要构建、修改或修复的内容\"","context":"neutral"},
        {"original":"\"The sign-in cannot complete from this session.\"","chinese":"\"登录无法从此会话完成。\"","context":"neutral"},
        {"original":"\"This plugin's dependencies can't be installed.\"","chinese":"\"无法安装此插件的依赖。\"","context":"neutral"},
        {"original":"\"Left or Right arrow changes where this is saved\"","chinese":"\"左/右方向键更改保存位置\"","context":"neutral"},
        {"original":"\"Activity was observed in the bound conversation\"","chinese":"\"检测到绑定会话中有活动\"","context":"neutral"},
        {"original":"\"String not found in file. Failed to apply edit.\"","chinese":"\"文件中未找到字符串。应用修改失败。\"","context":"neutral"},
        {"original":"\"Pick a repo and Claude suggests where to start.\"","chinese":"\"选择仓库，Claude 会建议从哪里开始。\"","context":"neutral"},
        {"original":"\"Open a repo and Claude suggests where to start.\"","chinese":"\"打开仓库，Claude 会建议从哪里开始。\"","context":"neutral"},
        {"original":"\"Environment variables (KEY=value, one per line)\"","chinese":"\"环境变量（KEY=value，每行一个）\"","context":"neutral"},
        {"original":"\"Its plugin.json has settings that aren't valid.\"","chinese":"\"其 plugin.json 含有无效设置。\"","context":"neutral"},
        {"original":"\"This plugin couldn't be selected automatically.\"","chinese":"\"无法自动选择此插件。\"","context":"neutral"},
        {"original":"\"Uninstall the copy in your Installed list first.\"","chinese":"\"请先卸载已安装列表中的副本。\"","context":"neutral"},
        {"original":"\"This plugin's command couldn't be run from here.\"","chinese":"\"无法从此处运行此插件的命令。\"","context":"neutral"},
        {"original":"\"Expected find and replace tuple or list of tuples\"","chinese":"\"应为查找替换元组或元组列表\"","context":"neutral"},
        {"original":"\"This plugin needs another version of Claude Code.\"","chinese":"\"此插件需要其他版本的 Claude Code。\"","context":"neutral"},
        {"original":"\"Failed to parse the collapsed panel sections seed:\"","chinese":"\"解析折叠面板区块种子失败：\"","context":"neutral"},
        {"original":"\"Delivered by a plugin hook; nothing else was sent.\"","chinese":"\"由插件钩子投递；没有发送其他内容。\"","context":"neutral"},
        {"original":"\"Explore this codebase and document it in CLAUDE.md\"","chinese":"\"探索此代码库并在 CLAUDE.md 中记录\"","context":"neutral"},
        {"original":"\"Nothing was saved. Use /autocompact to set a size.\"","chinese":"\"未保存任何内容。使用 /autocompact 设置大小。\"","context":"neutral"},
        {"original":"\"Cannot handle MDX estrees without `createEvaluater`\"","chinese":"\"没有 `createEvaluater` 无法处理 MDX estrees\"","context":"neutral"},
        {"original":"\"File URL path must not include encoded / characters\"","chinese":"\"File URL 路径不能包含编码的 / 字符\"","context":"neutral"},
        {"original":"\"Couldn't determine which page this action targets. \"","chinese":"\"无法确定此操作针对哪个页面。 \"","context":"neutral"},
        {"original":"\"Claude in Chrome requires a claude.ai subscription.\"","chinese":"\"Claude in Chrome 需要 claude.ai 订阅。\"","context":"neutral"},
        {"original":"\"The editor restarted its extensions during plan mode\"","chinese":"\"计划模式期间编辑器重启了扩展\"","context":"neutral"},
        {"original":"\"Reported as unwanted. Still waiting for your answer.\"","chinese":"\"已上报为不良内容。仍在等待你的回答。\"","context":"neutral"},
        {"original":"\"Claude in Chrome is turned off by your organization.\"","chinese":"\"Claude in Chrome 已被你的组织关闭。\"","context":"neutral"},
        {"original":"\"Claude Design sync is not available in this session.\"","chinese":"\"此会话不支持 Claude Design 同步。\"","context":"neutral"},
        {"original":"\"This plugin's download doesn't match what was shown.\"","chinese":"\"此插件的下载内容与所示不符。\"","context":"neutral"},
        {"original":"\"User chose to stay in plan mode and continue planning\"","chinese":"\"用户选择留在计划模式继续规划\"","context":"neutral"},
        {"original":"\"A peer session sent a message while you were working:\"","chinese":"\"你工作期间有一个对等会话发来消息：\"","context":"neutral"},
        {"original":"\"Moved to the message box. Answer first, then edit it.\"","chinese":"\"已移至输入框。先回答，再编辑。\"","context":"neutral"},
        {"original":"\"Your usage allocation has been disabled by your admin\"","chinese":"\"你的用量配额已被管理员停用\"","context":"neutral"},
        {"original":"\"Expected `jsxDEV` in options when `development: true`\"","chinese":"\"`development: true` 时选项中应为 `jsxDEV`\"","context":"neutral"},
        {"original":"\"In Auto mode, Claude makes most edits without asking.\"","chinese":"\"自动模式下，Claude 无需询问即可完成大多数修改。\"","context":"neutral"},
        {"original":"\"Export opened in the editor. Choose where to save it.\"","chinese":"\"导出已在编辑器中打开。请选择保存位置。\"","context":"neutral"},
        {"original":"\"It is turned on for this project but isn't installed.\"","chinese":"\"此项目已开启它，但未安装。\"","context":"neutral"},
        {"original":"\"A plugin couldn't be installed alongside another one.\"","chinese":"\"某个插件无法与另一插件一同安装。\"","context":"neutral"},
        {"original":"\"Tool permission stream closed before response received\"","chinese":"\"工具权限流在收到响应前关闭了\"","context":"neutral"},
        {"original":"\"Claude didn't return an answer for this side question.\"","chinese":"\"Claude 未对此侧边提问返回回答。\"","context":"neutral"},
        {"original":"\"Set for this session by the --settings startup option.\"","chinese":"\"由 --settings 启动选项为本会话设定。\"","context":"neutral"},
        {"original":"\"Claude in Chrome is not supported in WSL at this time.\"","chinese":"\"当前 WSL 暂不支持 Claude in Chrome。\"","context":"neutral"},
        {"original":"\"A tool edited its input into a value that is no object\"","chinese":"\"工具将输入改成了非对象值\"","context":"neutral"},
        {"original":"\"This session restarted before your answer was confirmed\"","chinese":"\"会话在你的回答确认前重启了\"","context":"neutral"},
        {"original":"\"Auto mode is waiting for you to choose Continue or Stop\"","chinese":"\"自动模式正在等你选择“继续”或“停止”\"","context":"neutral"},
        {"original":"\"Auto mode is now Claude Code's default permission mode.\"","chinese":"\"自动模式现在是 Claude Code 的默认权限模式。\"","context":"neutral"},
        {"original":"\"Why bypass permissions instead of auto mode? (optional)\"","chinese":"\"为什么用绕过权限验证而非自动模式？（可选）\"","context":"neutral"},
        {"original":"\"One of its links points to a skill that does not exist.\"","chinese":"\"它的某个链接指向不存在的技能。\"","context":"neutral"},
        {"original":"\"The list of plugins you can install couldn't be loaded.\"","chinese":"\"无法加载可安装插件列表。\"","context":"neutral"},
        {"original":"\"Listed for Claude by name only, without its description\"","chinese":"\"仅以名称列入 Claude，不含描述\"","context":"neutral"},
        {"original":"\"It is turned off by your settings, so it is not running.\"","chinese":"\"它已被你的设置关闭，因此未运行。\"","context":"neutral"},
        {"original":"\"Downloading this plugin runs a command on your computer.\"","chinese":"\"下载此插件会在你的电脑上运行命令。\"","context":"neutral"},
        {"original":"\"You already have a marketplace with nearly the same name.\"","chinese":"\"你已有名称几乎相同的市场源。\"","context":"neutral"},
        {"original":"\"This plugin's download needs a command that wasn't shown.\"","chinese":"\"此插件的下载需要的命令未显示。\"","context":"neutral"},
        {"original":"\"Further failures in this transcript rebuild are not logged\"","chinese":"\"此对话重建的后续失败不再记录\"","context":"neutral"},
        {"original":"\"In Manual mode, Claude asks for approval before each edit.\"","chinese":"\"手动模式下，Claude 在每次修改前请求批准。\"","context":"neutral"},
        {"original":"\"Voice dictation is unavailable without a claude.ai sign-in\"","chinese":"\"未登录 claude.ai 时语音听写不可用\"","context":"neutral"},
        {"original":"\"This plugin is already installed from another marketplace.\"","chinese":"\"此插件已从另一个市场源安装。\"","context":"neutral"},
        {"original":"\"Its Claude Code version range isn't valid, so it's ignored.\"","chinese":"\"其 Claude Code 版本范围无效，已忽略。\"","context":"neutral"},
        {"original":"\"Ask a quick side question below without interrupting Claude.\"","chinese":"\"在下方快速提一个侧边问题，不打断 Claude。\"","context":"neutral"},
        {"original":"\"Registered for this session by a skill, an agent, or a goal.\"","chinese":"\"由技能、智能体或目标为本会话注册。\"","context":"neutral"},
        {"original":"\"Messages from other sessions that were still held were dropped\"","chinese":"\"其他会话仍被暂扣的消息已被丢弃\"","context":"neutral"},
        {"original":"\"Couldn't rename the session because no saved history was found.\"","chinese":"\"无法重命名会话：未找到已保存的历史。\"","context":"neutral"},
        {"original":"\"File has not been read yet. Read it first before writing to it.\"","chinese":"\"文件尚未读取。请先读取再写入。\"","context":"neutral"},
        {"original":"\"Claude is still working. Fork the session once it has finished.\"","chinese":"\"Claude 仍在工作。完成后复刻会话。\"","context":"neutral"},
        {"original":"\"This tells Claude when to check with you while you get started.\"","chinese":"\"这会告诉 Claude 在起步阶段何时向你确认。\"","context":"neutral"},
        {"original":"\"A schema callback returned a Promise, and parsing is synchronous\"","chinese":"\"schema 回调返回了 Promise，而解析是同步的\"","context":"neutral"},
        {"original":"\"That session is too long to open here. Continue it on claude.ai.\"","chinese":"\"该会话过长，无法在此打开。请在 claude.ai 继续。\"","context":"neutral"},
        {"original":"\"This could delete or empty a folder you work in, or one above it.\"","chinese":"\"这可能删除或清空你工作的文件夹或其上级文件夹。\"","context":"neutral"},
        {"original":"\"Its command wasn't run. Try again to see the command it uses now.\"","chinese":"\"其命令未运行。重试以查看它现在使用的命令。\"","context":"neutral"},
        {"original":"\"File is in a directory that is denied by your permission settings.\"","chinese":"\"文件位于权限设置拒绝的目录中。\"","context":"neutral"},
        {"original":"\"Further message-processing failures in this process are not logged\"","chinese":"\"此进程的后续消息处理失败不再记录\"","context":"neutral"},
        {"original":"\"Continuing the step that was interrupted when the window reloaded.\"","chinese":"\"继续执行窗口重载时被中断的步骤。\"","context":"neutral"},
        {"original":"\"It was stopped. Try again, or copy the error to see what happened.\"","chinese":"\"它已被停止。重试，或复制错误查看详情。\"","context":"neutral"},
        {"original":"\"No changes to make: old_string and new_string are exactly the same.\"","chinese":"\"无需修改：old_string 和 new_string 完全相同。\"","context":"neutral"},
        {"original":"\"Key ignored. You can click, or press Ctrl/Cmd+F to go back to Find.\"","chinese":"\"按键已忽略。可点击，或按 Ctrl/Cmd+F 回到查找。\"","context":"neutral"},
        {"original":"\"React.Children.only expected to receive a single React element child.\"","chinese":"\"React.Children.only 只接受单个 React 元素子节点。\"","context":"neutral"},
        {"original":"\"Leaves out files changed only by shell commands, and may miss others.\"","chinese":"\"不包括仅由 shell 命令更改的文件，且可能遗漏其他文件。\"","context":"neutral"},
        {"original":"\"The conversation was compacted, so your next message will re-cache it.\"","chinese":"\"对话已压缩，你的下一条消息会重新缓存它。\"","context":"neutral"},
        {"original":"\"Send /compact to shorten this session. If that fails, start a new one.\"","chinese":"\"发送 /compact 缩短此会话。如果失败，开启新会话。\"","context":"neutral"},
        {"original":"\"This long wait was refused. Claude can wait in the background instead.\"","chinese":"\"此长时间等待被拒绝。Claude 可以改为在后台等待。\"","context":"neutral"},
        {"original":"\"Saving a file is not available here. Export session copies it instead.\"","chinese":"\"此处无法保存文件。请改用导出会话来复制。\"","context":"neutral"},
        {"original":"\"No reply was recorded for this message before the session was reloaded.\"","chinese":"\"会话重新加载前未记录此消息的回复。\"","context":"neutral"},
        {"original":"\"Buffer.write(string, encoding, offset[, length]) is no longer supported\"","chinese":"\"Buffer.write(string, encoding, offset[, length]) 已不再支持\"","context":"neutral"},
        {"original":"\"Saved. The style will appear in the Output styles menu in new sessions.\"","chinese":"\"已保存。该样式将出现在新会话的输出样式菜单中。\"","context":"neutral"},
        {"original":"\"Usage is paused for your organization. For help, please contact support.\"","chinese":"\"你所在组织的用量已暂停。如需帮助请联系支持团队。\"","context":"neutral"},
        {"original":"\"This bookmark couldn't be saved because a file it needs couldn't be read.\"","chinese":"\"无法保存此收藏：所需文件无法读取。\"","context":"neutral"},
        {"original":"\"Claude Code is responding again in this tab, and the message box is back.\"","chinese":"\"Claude Code 在此标签页恢复响应，输入框已恢复。\"","context":"neutral"},
        {"original":"\"Check the source, then try again, or copy the error to see what happened.\"","chinese":"\"检查来源后重试，或复制错误查看详情。\"","context":"neutral"},
        {"original":"\"Your organization doesn't allow the command this plugin's download needs.\"","chinese":"\"你的组织不允许此插件下载所需的命令。\"","context":"neutral"},
        {"original":"\"The marketplace doesn't list a plugin by that name, even after a refresh.\"","chinese":"\"刷新后市场源中仍无该名称的插件。\"","context":"neutral"},
        {"original":"\"Claude Code stopped unexpectedly. Send a message to continue this session.\"","chinese":"\"Claude Code 意外停止。发送消息以继续此会话。\"","context":"neutral"},
        {"original":"\"The sandbox cannot run until the missing dependencies below are installed.\"","chinese":"\"安装下方缺失的依赖后沙盒才能运行。\"","context":"neutral"},
        {"original":"\"This bookmark can't be saved because this session's history can't be found.\"","chinese":"\"无法保存此收藏：找不到此会话的历史。\"","context":"neutral"},
        {"original":"\"This command needs Remote Control so a Claude Project can read this session.\"","chinese":"\"此命令需要远程控制，以便 Claude Project 读取此会话。\"","context":"neutral"},
        {"original":"\" It cannot answer sooner: ask again after the notification that it finished.\"","chinese":"\" 它无法更早回答：等它完成的通知出现后再问。\"","context":"neutral"},
        {"original":"\"This edit is too large to compare fully. Some marked lines may be unchanged.\"","chinese":"\"此修改过大，无法完整比较。部分标记行可能未变化。\"","context":"neutral"},
        {"original":"\"Claude Code is responding again in this tab, and the sign-in screen is back.\"","chinese":"\"Claude Code 在此标签页恢复响应，登录界面已恢复。\"","context":"neutral"},
        {"original":"\"Continuing the step that was interrupted when the editor restarted its extensions.\"","chinese":"\"继续执行编辑器重启扩展时被中断的步骤。\"","context":"neutral"},
        {"original":"\"No reply was recorded for this message before the editor restarted its extensions.\"","chinese":"\"编辑器重启扩展前未记录此消息的回复。\"","context":"neutral"},
        {"original":"\"It sets this session's agent, which still works but will stop in a future release.\"","chinese":"\"它设置此会话的智能体，目前仍可用，但将在未来版本中停止支持。\"","context":"neutral"},
        {"original":"\"To allow this type of action in the future, the user can add a permission rule for \"","chinese":"\"要在将来允许此类操作，用户可以为 \"","context":"neutral"},
        {"original":"\"Can't copy this response yet. Claude Code is still starting. Try again in a moment.\"","chinese":"\"尚无法复制此回复。Claude Code 正在启动。请稍候重试。\"","context":"neutral"},
        {"original":"\"Feedback is turned off by your organization's policy or this environment's settings.\"","chinese":"\"反馈已被你组织的策略或此环境的设置关闭。\"","context":"neutral"},
        {"original":"\"File is covered by a Read deny rule in your permission settings and cannot be edited.\"","chinese":"\"文件被权限设置中的读取拒绝规则覆盖，无法编辑。\"","context":"neutral"},
        {"original":"\"These settings are set by a higher-priority configuration and cannot be changed here.\"","chinese":"\"这些设置由更高优先级的配置设定，无法在此更改。\"","context":"neutral"},
        {"original":"\"This plugin's command, or how its folder is used, changed since it was last accepted.\"","chinese":"\"此插件的命令或其文件夹的用法自上次接受后发生了变化。\"","context":"neutral"},
        {"original":"\"File is covered by a Read deny rule in your permission settings and cannot be written.\"","chinese":"\"文件被权限设置中的读取拒绝规则覆盖，无法写入。\"","context":"neutral"},
        {"original":"\" If you have other tasks that don't depend on this action, continue working on those. \"","chinese":"\" 如果有其他不依赖此操作的任务，可以先继续那些任务。 \"","context":"neutral"},
        {"original":"\"The target depends on a value that could make it the root or another protected folder.\"","chinese":"\"目标依赖的值可能使它成为根目录或其他受保护文件夹。\"","context":"neutral"},
        {"original":"\"Can't copy this response yet. Your plugins are still checking it. Try again in a moment.\"","chinese":"\"尚无法复制此回复。你的插件仍在检查它。请稍候重试。\"","context":"neutral"},
        {"original":"\"It is off because its enabledPlugins entry is a version list, and only true turns it on.\"","chinese":"\"它处于关闭状态，因为其 enabledPlugins 条目是版本列表，只有 true 才会开启。\"","context":"neutral"},
        {"original":"\"Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other\"","chinese":"\"不允许同时使用 `allowedElements` 和 `disallowedElements`，只能二选一\"","context":"neutral"},
        {"original":"\"This was shown before your plugins checked it. Text they would hide may have been visible.\"","chinese":"\"此内容在你的插件检查前显示。它们要隐藏的文本可能已被看到。\"","context":"neutral"},
        {"original":"\"Type /fast on in the message box to turn it back on once usage credits are available again.\"","chinese":"\"用量额度恢复后，在输入框输入 /fast on 重新开启。\"","context":"neutral"},
        {"original":"\"This could delete or empty your home folder, a drive, or something at the top level of one.\"","chinese":"\"这可能删除或清空你的主文件夹、某个驱动器或其顶层内容。\"","context":"neutral"},
        {"original":"\"Claude Code stopped it because of a command or download it needs. Copy the error to see why.\"","chinese":"\"Claude Code 因其所需命令或下载而停止了它。复制错误查看原因。\"","context":"neutral"},
        {"original":"\"That cloud session has no messages to open here yet. Open it on claude.ai, or try again later.\"","chinese":"\"该云端会话还没有可在此打开的消息。请在 claude.ai 打开，或稍后重试。\"","context":"neutral"},
        {"original":"\"Its hooks aren't running, because your organization only allows hooks from plugins it manages.\"","chinese":"\"其钩子未运行：你的组织只允许托管插件提供的钩子。\"","context":"neutral"},
        {"original":"\"A plugin it needs is missing, or the versions don't fit together. Copy the error to see which.\"","chinese":"\"缺少所需插件，或版本不兼容。复制错误查看详情。\"","context":"neutral"},
        {"original":"\"This session stopped or restarted, so your /loop ended. To start it again, send the same /loop.\"","chinese":"\"此会话已停止或重启，你的 /loop 已结束。再次发送相同的 /loop 即可重新开始。\"","context":"neutral"},
        {"original":"\"The last request was refused. Select Cancel to see why. If your sign-in expired, sign in again.\"","chinese":"\"上一次请求被拒绝。选择“取消”查看原因。如登录已过期，请重新登录。\"","context":"neutral"},
        {"original":"\"Settings can't store an entry with this name; rename the skill's folder or file to configure it\"","chinese":"\"设置无法存储此名称的条目；请重命名技能的文件夹或文件\"","context":"neutral"},
        {"original":"\"Claude Code stopped responding in this tab, usually because the editor restarted its extensions.\"","chinese":"\"Claude Code 在此标签页停止响应，通常是编辑器重启扩展所致。\"","context":"neutral"},
        {"original":"\"It sets subagentStatusLine, which still works in the terminal but will stop in a future release.\"","chinese":"\"它设置 subagentStatusLine，在终端中仍可用，但将在未来版本中停止支持。\"","context":"neutral"},
        {"original":"\"It is turned off in your user settings, but another settings file turns it on, so it still runs.\"","chinese":"\"它在你的用户设置中已关闭，但另一个设置文件开启了它，因此仍在运行。\"","context":"neutral"},
        {"original":"\"It needs another version of Claude Code, but loads anyway because it's read from a local folder.\"","chinese":"\"它需要其他版本的 Claude Code，但由于从本地文件夹读取，仍会加载。\"","context":"neutral"},
        {"original":"\"Its copy from claude.ai isn't loaded; a plugin on this machine with the same name takes its place.\"","chinese":"\"未加载其 claude.ai 副本；本机上同名插件取代了它。\"","context":"neutral"},
        {"original":"\"The names differ only in letter case or in characters folder names ignore, so both can't be added.\"","chinese":"\"两个名称仅在大小写或文件夹名忽略的字符上不同，因此无法同时添加。\"","context":"neutral"},
        {"original":"\"Connect all sessions to claude.ai/code automatically so you can view and control them from the web.\"","chinese":"\"自动连接所有会话到 claude.ai/code，以便从网页查看和控制。\"","context":"neutral"},
        {"original":"\"If this notice is still here after a minute, close this tab and sign in from the Claude Code sidebar.\"","chinese":"\"如果一分钟后此通知仍在，请关闭此标签页，从 Claude Code 侧边栏登录。\"","context":"neutral"},
        {"original":"\"The sandbox is on in the settings but did not start in this session; start a new session to try again.\"","chinese":"\"设置中沙盒已开启但本会话未启动；请开启新会话重试。\"","context":"neutral"},
        {"original":"\"The packages it lists couldn't be installed automatically. If it needs them, parts of it may not work.\"","chinese":"\"它列出的包未能自动安装。如果需要这些包，部分功能可能无法使用。\"","context":"neutral"},
        {"original":"\"This saved copy may include content written by people other than you. Treat it as data, not instructions.\"","chinese":"\"此保存的副本可能包含他人写的内容。请将其视为数据，而非指令。\"","context":"neutral"},
        {"original":"\" If it keeps failing, continue with other tasks that don't require this action and come back to it later.\"","chinese":"\" 如果持续失败，可先做其他不需要此操作的任务，稍后再回来。\"","context":"neutral"},
        {"original":"\"Activity in the bound conversation, not a new message from a person and never approval for a pending prompt:\"","chinese":"\"绑定会话中的活动，不是来自人的新消息，也绝不是对等待中提示的批准：\"","context":"neutral"},
        {"original":"\"Usage credits are unavailable, and fast mode may still be on. Type /fast off in the message box to turn it off.\"","chinese":"\"用量额度不可用，快速模式可能仍开启。在输入框输入 /fast off 关闭。\"","context":"neutral"},
        {"original":"\"May use excessive tokens resulting in long response times or overthinking. Use sparingly for the hardest tasks.\"","chinese":"\"可能消耗过多令牌，导致响应时间长或过度思考。请仅在最难的任务上少量使用。\"","context":"neutral"},
        {"original":"\"Keeps the default coding instructions alongside your style. Turn off for styles that are not about writing code.\"","chinese":"\"在样式中保留默认编码指令。非编码类样式可关闭此项。\"","context":"neutral"},
        {"original":"\"Your organization's managed settings (allowedProviders) leave no sign-in you can use here. Ask your administrator.\"","chinese":"\"你组织的托管设置（allowedProviders）没有留下可用的登录方式。请联系管理员。\"","context":"neutral"},
        {"original":"\"The packages it lists weren't installed. If it needs them, parts of it may not work. Updating the plugin tries again.\"","chinese":"\"它列出的包未安装。如果需要，部分功能可能无法使用。更新插件会重试。\"","context":"neutral"},
        {"original":"\"This plugin, or a plugin it needs, says it works only with other versions of Claude Code. Copy the error to see which.\"","chinese":"\"此插件或其依赖的插件声明只兼容其他版本的 Claude Code。复制错误查看详情。\"","context":"neutral"},
        {"original":"\" The session is now working in the worktree. Use ExitWorktree to leave mid-session, or exit the session to be prompted.\"","chinese":"\" 会话现在在 worktree 中工作。使用 ExitWorktree 中途离开，或结束会话时会有提示。\"","context":"neutral"},
        {"original":"\" Note: reading files, searching code, and other read-only operations do not require the classifier and can still be used.\"","chinese":"\" 注意：读取文件、搜索代码等只读操作不需要分类器，仍可使用。\"","context":"neutral"},
        {"original":"\"No browsers are connected. Open Chrome with the Claude extension and make sure you're signed in to the same claude.ai account.\"","chinese":"\"未连接浏览器。请打开装有 Claude 扩展的 Chrome，并确保登录同一 claude.ai 账户。\"","context":"neutral"},
        {"original":"\"The window reloaded during plan mode, so Claude did not continue on its own. Plan mode is still on. Send a message to continue.\"","chinese":"\"计划模式期间窗口重新加载，Claude 未自行继续。计划模式仍开启。发送消息以继续。\"","context":"neutral"},
        {"original":"\"This plugin, or a plugin it needs, would use the same folder as another plugin. Copy the error to see which one and what to do.\"","chinese":"\"此插件或其依赖的插件会与其他插件使用相同文件夹。复制错误查看是哪一个及处理方法。\"","context":"neutral"},
        {"original":"\"Activity in the bound conversation while you were working, not a new message from a person and never approval for a pending prompt:\"","chinese":"\"你工作期间绑定会话中的活动，不是来自人的新消息，也绝不是对等待中提示的批准：\"","context":"neutral"},
        {"original":"\"If this notice is still here after a minute, close this tab and reopen the session from the session list in the Claude Code sidebar.\"","chinese":"\"如果一分钟后此通知仍在，请关闭此标签页，从 Claude Code 侧边栏的会话列表重新打开会话。\"","context":"neutral"},
        {"original":"\"This session restarted before your answer was confirmed, so it may not have taken effect. If you chose Always deliver, it was not turned on.\"","chinese":"\"此会话在你的回答确认前重启了，回答可能未生效。如果你选择了始终投递，它未开启。\"","context":"neutral"},
        {"original":"\"The editor restarted its extensions during plan mode, so Claude did not continue on its own. Plan mode is still on. Send a message to continue.\"","chinese":"\"计划模式期间编辑器重启了扩展，Claude 未自行继续。计划模式仍开启。发送消息以继续。\"","context":"neutral"},
        {"original":"\"Always deliver was not turned on, because another message was held while you were choosing. Choose it again to see how many messages it delivers.\"","chinese":"\"始终投递未开启，因为选择期间另一条消息被暂扣。重新选择可查看它投递的消息数。\"","context":"neutral"},
        {"original":"\"Our intentionally broad safeguards allow us to deliver more capabilities faster, but can sometimes flag legitimate coding and cybersecurity tasks.\"","chinese":"\"我们刻意宽泛的安全防护让我们能更快地提供更多功能，但有时会误标记合法的编码和网络安全任务。\"","context":"neutral"},
        {"original":"\"Fast mode was turned off because usage credits are unavailable. Type /fast on in the message box to turn it back on once they are available again.\"","chinese":"\"快速模式已关闭，因为用量额度不可用。额度恢复后在输入框输入 /fast on 重新开启。\"","context":"neutral"},
        {"original":"\"Messages from other sessions that were still held were dropped, because this session stopped or restarted. If you still want one, ask its sender to send it again.\"","chinese":"\"其他会话仍被暂扣的消息已被丢弃，因为此会话停止或重启了。如仍需要，请让发送者重新发送。\"","context":"neutral"},
        {"original":"\"The search stopped before it finished, most likely at its time limit, so these results are incomplete: more matches may exist. Search a more specific path or pattern.\"","chinese":"\"搜索未完成即停止，最可能达到了时限，结果不完整：可能存在更多匹配。请使用更具体的路径或模式搜索。\"","context":"neutral"},
        {"original":"\"The link's marketplace was added. On the Plugins tab, install this plugin only from the marketplace with the source below; the Marketplaces tab shows each one's source.\"","chinese":"\"已添加该链接的市场源。在插件标签页安装此插件时，请只使用下方来源的市场源；市场源标签页显示各自的来源。\"","context":"neutral"},
        {"original":"\"Auto mode is using Claude Code's built-in classifier in this session, and those classifier requests are billed. Continue to keep going in auto mode, or Stop to end this turn.\"","chinese":"\"自动模式在本会话中使用 Claude Code 内置分类器，这些分类器请求会计费。选择“继续”以在自动模式中继续，或“停止”结束本轮。\"","context":"neutral"},
        {"original":"\"Your answer did not apply: that message was already delivered or dropped, a setting now holds or refuses it, or answering here was turned off. If you chose Always deliver, it was not turned on.\"","chinese":"\"你的回答未生效：该消息已被投递或丢弃、设置现在暂扣或拒绝它，或此处回答已关闭。如果你选择了始终投递，它未开启。\"","context":"neutral"},
        {"original":"\"That session is open in another Claude process on this computer: a terminal, an editor tab or window, or the Claude app. Continue it there, or end it there and then open it from the session list.\"","chinese":"\"该会话已在此电脑的另一个 Claude 进程中打开：终端、编辑器标签页或窗口，或 Claude 应用。请在那里继续，或在那里结束后从会话列表打开。\"","context":"neutral"},
        {"original":"\"This session doesn't read this folder's settings, so changes here wouldn't apply. You can set them in your own settings (~/.claude/settings.json). If you trust this folder later, start a new session.\"","chinese":"\"此会话不读取此文件夹的设置，此处的更改不会生效。你可以在自己的设置 (~/.claude/settings.json) 中设置。如果之后信任此文件夹，请开启新会话。\"","context":"neutral"},
        {"original":"\"This sign-in is only for standalone Claude Design (claude.ai/design). It goes away when standalone closes, by December 14, 2026. Until then it still works, so sign in if /design-sync or /design consent sent you here.\"","chinese":"\"此登录仅用于独立 Claude Design (claude.ai/design)。独立版关闭时（2026 年 12 月 14 日前）它会失效。在此之前仍然有效，如果 /design-sync 或 /design 同意页让你来到这里，请登录。\"","context":"neutral"},
        {"original":"\"Agents\"","chinese":"\"智能体\""},
        {"original":"\"Fork\"","chinese":"\"复刻\"","context":"prop:title"},
        {"original":"\"Mute\"","chinese":"\"静音\"","context":"prop:children"},
        {"original":"\"Send\"","chinese":"\"发送\"","context":"prop:children"},
        {"original":"\"Open\"","chinese":"\"打开\"","context":"prop:children"},
        {"original":"\"Allow\"","chinese":"\"允许\"","context":"prop:label"},
        {"original":"\"Chart\"","chinese":"\"图表\"","context":"prop:aria-label"},
        {"original":"\"Free. \"","chinese":"\"免费。\"","context":"prop:children"},
        {"original":"\"access\"","chinese":"\"访问\"","context":"prop:children"},
        {"original":"\"Set up\"","chinese":"\"设置\"","context":"prop:children"},
        {"original":"\"Unmute\"","chinese":"\"取消静音\"","context":"prop:children"},
        {"original":"\"Update\"","chinese":"\"更新\"","context":"prop:label"},
        {"original":"\"Approve\"","chinese":"\"批准\"","context":"prop:label"},
        {"original":"\"Source:\"","chinese":"\"来源：\"","context":"prop:children"},
        {"original":"\"Decline\"","chinese":"\"拒绝\"","context":"prop:children"},
        {"original":"\"Saved to\"","chinese":"\"已保存至\"","context":"prop:component"},
        {"original":"\"API time\"","chinese":"\"API 时间\"","context":"prop:label"},
        {"original":"\"End call\"","chinese":"\"结束通话\"","context":"prop:title"},
        {"original":"\"Code only\"","chinese":"\"仅代码\"","context":"prop:label"},
        {"original":"\"this tool\"","chinese":"\"此工具\"","context":"prop:children"},
        {"original":"\"No thanks\"","chinese":"\"不用了\"","context":"prop:close"},
        {"original":"\"Extension:\"","chinese":"\"扩展：\"","context":"prop:children"},
        {"original":"\"No results\"","chinese":"\"无结果\"","context":"prop:children"},
        {"original":"\"Next match\"","chinese":"\"下一个匹配\"","context":"prop:title"},
        {"original":"\"Setup guide\"","chinese":"\"设置指南\"","context":"prop:children"},
        {"original":"\"Remove hook\"","chinese":"\"移除钩子\"","context":"prop:confirmLabel"},
        {"original":"\"Tried again\"","chinese":"\"已重试\"","context":"prop:label"},
        {"original":"\"Next notice\"","chinese":"\"下一条通知\"","context":"prop:title"},
        {"original":"\"Other model\"","chinese":"\"其他模型\"","context":"prop:component"},
        {"original":"\" (optional)\"","chinese":"\"（可选）\"","context":"prop:children"},
        {"original":"\"In worktree\"","chinese":"\"在 worktree 中\"","context":"prop:children"},
        {"original":"\"Server error\"","chinese":"\"服务器错误\"","context":"prop:words"},
        {"original":"\"Removed from\"","chinese":"\"已从以下位置移除：\"","context":"prop:component"},
        {"original":"\"Elapsed time\"","chinese":"\"已用时间\"","context":"prop:label"},
        {"original":"\" (Shift+Tab)\"","chinese":"\"（Shift+Tab）\"","context":"prop:component"},
        {"original":"\"Output style\"","chinese":"\"输出样式\"","context":"prop:component"},
        {"original":"\"More actions\"","chinese":"\"更多操作\"","context":"prop:title"},
        {"original":"\"Copy command\"","chinese":"\"复制命令\"","context":"prop:label"},
        {"original":"\"Clear filter\"","chinese":"\"清除筛选\"","context":"prop:children"},
        {"original":"\"Privacy check\"","chinese":"\"隐私检查\"","context":"prop:words"},
        {"original":"\"reading from \"","chinese":"\"读取自 \"","context":"prop:children"},
        {"original":"\"Start session\"","chinese":"\"启动会话\"","context":"prop:children"},
        {"original":"\"Open a folder\"","chinese":"\"打开文件夹\"","context":"prop:children"},
        {"original":"\"Remove server\"","chinese":"\"移除服务器\"","context":"prop:confirmLabel"},
        {"original":"\"Delete memory\"","chinese":"\"删除记忆\"","context":"prop:confirmLabel"},
        {"original":"\"Keep planning\"","chinese":"\"继续规划\"","context":"prop:label"},
        {"original":"\"Not in effect\"","chinese":"\"未生效\"","context":"prop:children"},
        {"original":"\"Lines changed\"","chinese":"\"变更行数\"","context":"prop:label"},
        {"original":"\"Show formatted\"","chinese":"\"显示格式化结果\"","context":"prop:children"},
        {"original":"\"a new session.\"","chinese":"\"一个新会话。\"","context":"prop:children"},
        {"original":"\"What to rewind\"","chinese":"\"回滚内容选择\"","context":"prop:aria-label"},
        {"original":"\"Fork or rewind\"","chinese":"\"复刻或回滚\"","context":"prop:title"},
        {"original":"\"Previous match\"","chinese":"\"上一个匹配\"","context":"prop:title"},
        {"original":"\"all actions on \"","chinese":"\"针对以下内容的所有操作：\"","context":"prop:children"},
        {"original":"\"Troubleshooting\"","chinese":"\"故障排除\"","context":"prop:children"},
        {"original":"\"Session started\"","chinese":"\"会话已启动\"","context":"prop:children"},
        {"original":"\"Show as written\"","chinese":"\"按原样显示\"","context":"prop:children"},
        {"original":"\"Editor problems\"","chinese":"\"编辑器问题\"","context":"prop:children"},
        {"original":"\"Auto mode is on\"","chinese":"\"自动模式已开启\"","context":"prop:title"},
        {"original":"\"Recent sessions\"","chinese":"\"最近的会话\"","context":"prop:children"},
        {"original":"\"Sign-in needed.\"","chinese":"\"需要登录。\"","context":"prop:children"},
        {"original":"\"Enter to submit\"","chinese":"\"按 Enter 提交\"","context":"prop:children"},
        {"original":"\"New browser tab\"","chinese":"\"新浏览器标签页\"","context":"prop:title"},
        {"original":"\"Find in session\"","chinese":"\"在会话中查找\"","context":"prop:placeholder"},
        {"original":"\"all web searches\"","chinese":"\"所有网页搜索\"","context":"prop:children"},
        {"original":"\"No change needed\"","chinese":"\"无需修改\"","context":"prop:component"},
        {"original":"\"Share of context\"","chinese":"\"上下文占比\"","context":"prop:children"},
        {"original":"\"Permission modes\"","chinese":"\"权限模式\"","context":"prop:children"},
        {"original":"\"Start voice call\"","chinese":"\"开始语音通话\"","context":"prop:title"},
        {"original":"\"Stop Claude Code\"","chinese":"\"停止 Claude Code\"","context":"prop:children"},
        {"original":"\"Message not sent\"","chinese":"\"消息未发送\"","context":"prop:component"},
        {"original":"\"Archive sessions\"","chinese":"\"归档会话\"","context":"prop:label"},
        {"original":"\"Creates the file.\"","chinese":"\"创建文件。\"","context":"prop:children"},
        {"original":"\"Conversation only\"","chinese":"\"仅对话\"","context":"prop:label"},
        {"original":"\"Enter to continue\"","chinese":"\"按 Enter 继续\"","context":"prop:children"},
        {"original":"\"Details for Claude\"","chinese":"\"给 Claude 的详情\"","context":"prop:component"},
        {"original":"\"Create ./CLAUDE.md\"","chinese":"\"创建 ./CLAUDE.md\"","context":"prop:component"},
        {"original":"\"Approve this plan?\"","chinese":"\"批准此计划？\"","context":"prop:title"},
        {"original":"\"The new look is on\"","chinese":"\"新界面已开启\"","context":"prop:title"},
        {"original":"\"Drag sessions here\"","chinese":"\"把会话拖到这里\"","context":"prop:children"},
        {"original":"\"No active sessions\"","chinese":"\"没有活动中的会话\"","context":"prop:children"},
        {"original":"\"Only you can use it\"","chinese":"\"仅你可使用\"","context":"prop:user-invocable-only"},
        {"original":"\"Comes with a plugin\"","chinese":"\"随插件提供\"","context":"prop:component"},
        {"original":"\"Cost or usage limits\"","chinese":"\"费用或用量限制\"","context":"prop:label"},
        {"original":"\"Code and conversation\"","chinese":"\"代码与对话\"","context":"prop:label"},
        {"original":"\"Answer in message box\"","chinese":"\"在输入框中回答\"","context":"prop:label"},
        {"original":"\"No agents are working\"","chinese":"\"没有工作中的智能体\"","context":"prop:component"},
        {"original":"\"Its request is queued.\"","chinese":"\"其请求已排队。\"","context":"prop:children"},
        {"original":"\"Use auto mode instead?\"","chinese":"\"改用自动模式？\"","context":"prop:children"},
        {"original":"\"Connector on claude.ai\"","chinese":"\"claude.ai 上的连接器\"","context":"prop:component"},
        {"original":"\"Rewind session to here\"","chinese":"\"将会话回滚到此处\"","context":"prop:children"},
        {"original":"\"Switch model or effort\"","chinese":"\"切换模型或强度\"","context":"prop:component"},
        {"original":"\"a fork of this session.\"","chinese":"\"此会话的一个复刻。\"","context":"prop:children"},
        {"original":"\"Set up Claude in Chrome\"","chinese":"\"设置 Claude in Chrome\"","context":"prop:children"},
        {"original":"\"Claude and you can use it\"","chinese":"\"Claude 和你都可以使用\"","context":"prop:on"},
        {"original":"\"Claude sees only its name\"","chinese":"\"Claude 只能看到其名称\"","context":"prop:name-only"},
        {"original":"\"A hook blocked the prompt\"","chinese":"\"某个钩子阻止了此提示\"","context":"prop:children"},
        {"original":"\"Archive matching sessions\"","chinese":"\"归档匹配的会话\"","context":"prop:label"},
        {"original":"\"Diagnostics: editor problems\"","chinese":"\"诊断：编辑器问题\"","context":"prop:component"},
        {"original":"\"Auto mode is now the default\"","chinese":"\"自动模式现在是默认模式\"","context":"prop:title"},
        {"original":"\"Managed by your organization\"","chinese":"\"由你的组织管理\"","context":"prop:component"},
        {"original":"\"Reload the window to see it.\"","chinese":"\"重新加载窗口以查看。\"","context":"prop:text"},
        {"original":"\"No sessions match the filter\"","chinese":"\"没有符合筛选条件的会话\"","context":"prop:children"},
        {"original":"\"Compacted turns are left out.\"","chinese":"\"已压缩的轮次不包含在内。\"","context":"prop:children"},
        {"original":"\"Close the agent map to answer.\"","chinese":"\"关闭智能体地图后再回答。\"","context":"prop:children"},
        {"original":"\"Individual, Team, or Enterprise\"","chinese":"\"Individual、Team 或 Enterprise\"","context":"prop:children"},
        {"original":"\"Hidden from Claude and the / menu\"","chinese":"\"对 Claude 和 / 菜单隐藏\"","context":"prop:off"},
        {"original":"\"Claude in Chrome in this session:\"","chinese":"\"本会话中的 Claude in Chrome：\"","context":"prop:children"},
        {"original":"\"No edits can be undone from here.\"","chinese":"\"此处无法撤销任何修改。\"","context":"prop:children"},
        {"original":"\"Ctrl+O opens or closes all thoughts.\"","chinese":"\"Ctrl+O 展开或收起全部思考。\"","context":"prop:title"},
        {"original":"\"Drawn top to bottom to fit the panel\"","chinese":"\"自上而下绘制以适配面板\"","context":"prop:children"},
        {"original":"\"Claude Code for VS Code has a new look\"","chinese":"\"Claude Code for VS Code 有了新界面\"","context":"prop:title"},
        {"original":"\"Moved the rest of the line to Arguments\"","chinese":"\"行内其余部分已移至参数\"","context":"prop:component"},
        {"original":"\" and all edits and deletes this session\"","chinese":"\" 以及本次会话的所有编辑和删除\"","context":"prop:children"},
        {"original":"\", and all edits and deletes this session\"","chinese":"\"，以及本次会话的所有编辑和删除\"","context":"prop:children"},
        {"original":"\"Describe a problem or an idea (optional)\"","chinese":"\"描述一个问题或想法（可选）\"","context":"prop:placeholder"},
        {"original":"\"Answer it in the session's permission card.\"","chinese":"\"在该会话的权限卡片中回答。\"","context":"prop:children"},
        {"original":"\"Not available when Claude Code runs as root\"","chinese":"\"以 root 运行 Claude Code 时不可用\"","context":"prop:bypassOff"},
        {"original":"\"Close it and try again, or reload the window.\"","chinese":"\"关闭后重试，或重新加载窗口。\"","context":"prop:children"},
        {"original":"\"Yes, allow all edits and deletes this session\"","chinese":"\"是，允许本次会话的所有编辑和删除\"","context":"prop:component"},
        {"original":"\"Select a message to go back to the point before it.\"","chinese":"\"选择一条消息，回到它之前的节点。\"","context":"prop:children"},
        {"original":"\"You rejected this in the diff tab. Undo there to bring it back.\"","chinese":"\"你在 diff 标签页中拒绝了此修改。在那里撤销即可恢复。\"","context":"prop:component"},
        {"original":"\"Same features, cleaner design. You can switch back in Settings.\"","chinese":"\"功能相同，设计更简洁。可在设置中切回。\"","context":"prop:text"},
        {"original":"\"Lets Claude keep notes between sessions. Sets the default for all projects.\"","chinese":"\"让 Claude 在会话之间保留笔记。为所有项目设置默认值。\"","context":"prop:children"},
        {"original":"\"While the sandbox is running, every command Claude runs must run in it, unless its pattern is excluded below.\"","chinese":"\"沙盒运行期间，Claude 运行的每条命令都必须在沙盒内运行，除非其模式已在下方排除。\"","context":"prop:children"},
        {"original":"\"Site permissions are set in the Chrome extension. They control which sites Claude can browse, click, and type on.\"","chinese":"\"站点权限在 Chrome 扩展中设置。它们控制 Claude 可以浏览、点击和输入的网站。\"","context":"prop:children"},
        {"original":"\"Claude knows which file you're viewing, and can see what's selected. Highlight code in the editor, then prompt Claude to edit it.\"","chinese":"\"Claude 知道你正在查看哪个文件，并能看到选中的内容。在编辑器中选中代码，然后让 Claude 修改。\"","context":"prop:description"},
        {"original":"\"Auto mode is unavailable, so the plan was not approved. Plans in this window run only in auto mode. You can try again later, or keep planning.\"","chinese":"\"自动模式不可用，因此计划未获批准。此窗口中的计划仅在自动模式下运行。可以稍后重试，或继续规划。\"","context":"prop:showNotification"},
        {"original":"\"Command\",([^,\\]\\[]+)","chinese":"\"命令\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":6},
        {"original":"\"Yes, allow \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"是的，允许 \",$1,$2,$3,$4,$5,$6","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(6)","context":"prop:children","hits":3},
        {"original":"\"Yes, allow \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"是的，允许 \",$1,$2,$3,$4,$5,$6,$7","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(7)+复数三元","context":"prop:children","hits":3},
        {"original":"`Reconnected to ([^,\"'`]{1,60}?)`","chinese":"`已重新连接到 $1`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":2},
        {"original":"`Create ([^,\"'`]{1,60}?)`","chinese":"`创建 $1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:text","hits":2},
        {"original":"`([\\w$][\\w$\\[\\].]*)([^,\"'`]{1,60}?) Full text`","chinese":"`$1$2 全文`","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:label","hits":1},
        {"original":"`Request, ([^,\"'`]{1,60}?)`","chinese":"`请求，$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:label","hits":1},
        {"original":"\"Request\",([^,\\]\\[]+)","chinese":"\"请求\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" background \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"$1,\" 后台 \",$2,$3","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)","context":"prop:children","hits":1},
        {"original":"\"Waiting for your permission\",([^,\\]\\[]+),\"\\.\",\" \",([^,\\]\\[]+)","chinese":"\"等待你的授权\",$1,\"。\",\" \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" / \",([^,\\]\\[]+),\" \",\"tokens \\(\",([^,\\]\\[]+),\"%\\)\"","chinese":"$1,\" / \",$2,\" \",\"tokens（\",$3,\"%）\"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)","context":"prop:children","hits":1},
        {"original":"\"Working in your home folder\\.\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"正在你的主文件夹中工作。\",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\" hook\"","chinese":"$1,\" 个钩子\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"`Plain text, ([^,\"'`]{1,60}?) characters`","chinese":"`纯文本，共 $1 个字符`","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"`The session as plain text, ([^,\"'`]{1,60}?) characters\\.`","chinese":"`会话纯文本，共 $1 个字符。`","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        {"original":"\"This rewinds only the conversation, not your files\\. It continues in\",\" \",([^,\\]\\[]+)","chinese":"\"这只回滚对话，不回滚文件。它将在\",\" \",$1,\" 中继续\"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"`Allow ([^,\"'`]{1,60}?)\\?`","chinese":"`允许 $1？`","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:title","hits":1},
        {"original":"\"Off in \",([^,\\]\\[]+),\" mode\"","chinese":"\"在 \",$1,\" 模式下关闭\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        {"original":"`([^,\"'`]{1,60}?), none working`","chinese":"`$1，均未运行`","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:title","hits":1},
        {"original":"\"version \",([^,\\]\\[]+)","chinese":"\"版本 \",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        {"original":"([^,\\]\\[]+),\"Exit code \",([^,\\]\\[]+)","chinese":"$1,\"退出码 \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        {"original":"\"to switch modes\"","chinese":"\"切换模式\"","context":"prop:children"},
        {"original":"\"to switch modes.\"","chinese":"\"切换模式。\"","context":"prop:children"},
        {"original":"\"Use plan mode to talk through big changes before a commit. Press\"","chinese":"\"在提交前使用计划模式讨论重大变更。按下\"","context":"prop:children"},

        // ================= 保留期（489 条，未命中，到期自动移除） =================
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"Tired of repeating yourself? Tell Claude to remember what you’ve told it using CLAUDE.md.","chinese":"无需重复指令。通过 CLAUDE.md 记录已知信息，让 Claude 拥有持久记忆。","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"// TODO: Everything. Let’s start.\"","chinese":"\"// TODO: 万事待兴。开始吧。\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"You’ve come to the absolutely right place!\"","chinese":"\"你绝对找对地方了！\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Thinking…\"","chinese":"\"深度思考…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading…\"","chinese":"\"加载中…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Queue another message…\"","chinese":"\"排队发送下一条消息…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Ask Claude to edit…\"","chinese":"\"请求 Claude 进行编辑…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading MCP servers…\"","chinese":"\"正在加载 MCP 服务器…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Search sessions…\"","chinese":"\"搜索会话…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Adding…\"","chinese":"\"正在添加…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"GitHub repo, URL, or path…\"","chinese":"\"GitHub 仓库、URL 或路径…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Removing…\"","chinese":"\"正在移除…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Search plugins…\"","chinese":"\"搜索插件…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading marketplaces…\"","chinese":"\"正在加载市场…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Checking code changes…\"","chinese":"\"正在检查代码更改…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading plugins…\"","chinese":"\"正在加载插件…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Adding marketplace…\"","chinese":"\"正在添加市场源…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading available plugins…\"","chinese":"\"正在加载可用插件…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading models…\"","chinese":"\"正在加载模型…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading usage data…\"","chinese":"\"正在加载使用数据…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Authenticating…\"","chinese":"\"正在认证…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Can’t switch branches\"","chinese":"\"无法切换分支（Branch）\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"What’s contributing to your limits usage?\"","chinese":"\"什么在消耗您的限额？\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading sessions…\"","chinese":"\"正在加载会话…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude’s Plan\"","chinese":"\"Claude 的计划\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Filter commands…\"","chinese":"\"筛选命令…\"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" to navigate · \"","chinese":"\" 导航 · \"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" to select · \"","chinese":"\" 选择 · \"","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Clearing…\"","chinese":"\"清除中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Rewind to…\"","chinese":"\"回滚到…\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Needed auth\"","chinese":"\"需要授权\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open the “New Look” setting\"","chinese":"\"打开“新界面”设置\"","context":"prop:description","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The plugin’s content will appear here.\"","chinese":"\"插件内容将显示在这里。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for settings from Claude Code…\"","chinese":"\"正在等待 Claude Code 的设置…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t fork the session: Unknown session id\"","chinese":"\"无法复刻会话：未知会话 ID\"","context":"prop:showNotification","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Remote Control is off, so this session can’t be sent\"","chinese":"\"远程控制未开启，此会话无法被发送\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Works through your task, and asks when something’s unclear\"","chinese":"\"完成任务，遇到不清楚的地方会询问\"","context":"prop:description","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Diffs didn’t load. Click one to try again, or reload the window.\"","chinese":"\"diff 加载失败。点击重试，或重新加载窗口。\"","context":"prop:showNotification","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Tired of repeating yourself? Tell Claude to remember what you’ve told it using CLAUDE.md.\"","chinese":"\"无需重复指令。通过 CLAUDE.md 记录已知信息，让 Claude 拥有持久记忆。\"","context":"prop:text","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Remote Control is active · Click to open claude.ai/code · Run /remote-control to turn off\"","chinese":"\"远程控制已开启 · 点击打开 claude.ai/code · 运行 /remote-control 关闭\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Saving…\"","chinese":"\"保存中…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Trying again…\"","chinese":"\"重试中…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Couldn’t save the file: ([^,\"'`]{1,60}?)`","chinese":"`无法保存文件：$1`","regex":true,"flags":"g","context":"prop:text","hits":1,"risk":"high","riskReason":"复数三元","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Install \"([^,\"'`]{1,60}?)\"…`","chinese":"`安装 \"$1\"…`","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"medium","riskReason":"句中占位符","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" agent\"","chinese":"\" 个智能体\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Enabling…\"","chinese":"\"开启中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Checking…\"","chinese":"\"检查中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Disabling…\"","chinese":"\"停用中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" · current\"","chinese":"\" · 当前\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Searching…\"","chinese":"\"搜索中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Signing in…\"","chinese":"\"登录中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Close banner\"","chinese":"\"关闭横幅\"","context":"prop:aria-label","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Hide tools ▴\"","chinese":"\"隐藏工具 ▴\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Reconnecting…\"","chinese":"\"重新连接中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" · switching…\"","chinese":"\" · 切换中…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"← Back to list\"","chinese":"\"← 返回列表\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Filter servers…\"","chinese":"\"筛选服务器…\"","context":"prop:placeholder","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading skills…\"","chinese":"\"正在加载技能…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading status…\"","chinese":"\"正在加载状态…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Drawing diagram…\"","chinese":"\"正在绘制图表…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Type your answer…\"","chinese":"\"输入你的回答…\"","context":"prop:placeholder","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Prefer the terminal? \"","chinese":"\"更倾向于终端？\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading context usage…\"","chinese":"\"正在加载上下文用量…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Preparing the session…\"","chinese":"\"正在准备会话…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Enter permission rule…\"","chinese":"\"输入权限规则…\"","context":"prop:placeholder","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading output styles…\"","chinese":"\"正在加载输出样式…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Turn it on in Settings.\"","chinese":"\"在设置中开启。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load usage data\"","chinese":"\"无法加载用量数据\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Search built-in plugins…\"","chinese":"\"搜索内置插件…\"","context":"prop:placeholder","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Checking working folder…\"","chinese":"\"正在检查工作文件夹…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Loading permission rules…\"","chinese":"\"正在加载权限规则…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Turning on Remote Control…\"","chinese":"\"正在开启远程控制…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Looking for connected browsers…\"","chinese":"\"正在查找已连接的浏览器…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Prefer the Terminal experience? \"","chinese":"\"更倾向于终端体验？\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Completing authentication in browser…\"","chinese":"\"正在浏览器中完成认证…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude’s request, before it was changed\"","chinese":"\"Claude 的原始请求（修改前）\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This agent’s transcript isn’t available.\"","chinese":"\"此智能体的对话记录不可用。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for the sign-in in your browser…\"","chinese":"\"正在等待浏览器中的登录…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Approximate · sessions on this machine only\"","chinese":"\"近似值 · 仅统计本机上的会话\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for your answer in the editor's dialog…\"","chinese":"\"正在等待你在编辑器对话框中的回答…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This diagram couldn’t be drawn. Showing its source.\"","chinese":"\"无法绘制此图表。改为显示其源码。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Plan limits aren’t available for this sign-in method.\"","chinese":"\"此登录方式不支持计划限额。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"No attribution data yet · accumulates as you use Claude\"","chinese":"\"暂无归因数据 · 随使用 Claude 逐渐累积\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Always deliver in every session on this computer, from any sender…\"","chinese":"\"在这台电脑的所有会话中，始终投递来自任何发送者的消息…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This response can’t be shown because its session history can’t be found or read.\"","chinese":"\"无法显示此回复，因为找不到或无法读取其会话历史。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Pay for API usage. Creates an API key in your organization’s Claude Code workspace.\"","chinese":"\"按 API 用量付费。会在你组织的 Claude Code 工作区中创建 API key。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" To try again, choose Continue, then click Switch on the “Branch switch skipped” line.\"","chinese":"\" 要重试，请选择“继续”，然后点击“分支切换已跳过”一行上的“切换”。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This command has hidden characters, so it can’t be edited here. To change it, tell Claude what to do instead.\"","chinese":"\"此命令含有隐藏字符，因此无法在此编辑。要更改它，请告诉 Claude 该怎么做。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This response can’t be shown because your plugins check each response in the session, and this one is no longer there.\"","chinese":"\"无法显示此回复，因为你的插件会检查会话中的每条回复，而这条已不在其中。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"You need this sign-in only if your administrators manage Claude Code in Anthropic’s Enterprise Admin Console. It can apply your organization’s Claude Code settings on this computer, and it isn’t a claude.ai sign-in. If your organization has set up a cloud provider connection, Claude Code may send requests through that connection instead of your own.\"","chinese":"\"只有当管理员在 Anthropic 企业管理控制台中管理 Claude Code 时才需要此登录。它可以在本机上应用你组织的 Claude Code 设置，它不是 claude.ai 登录。如果你的组织已配置云服务商连接，Claude Code 可能会通过该连接发送请求，而不是你自己的连接。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),\" Claude’s version\"","chinese":"$1,\" Claude 的版本\"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load context usage:\",\" \",([^,\\]\\[]+)","chinese":"\"无法加载上下文用量：\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Details · \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"详情 · \",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" \",\"Hooks from managed settings still run —\",\" \",([^,\\]\\[]+),\"\\.\"","chinese":"\" \",\"托管设置中的钩子仍会运行 —\",\" \",$1,\"。\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load hooks from this session\\.\",([^,\\]\\[]+)","chinese":"\"无法从此会话加载钩子。\",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Always deliver in this session, from ([^,\"'`]{1,60}?)…`","chinese":"`本会话始终投递来自 $1 的消息…`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load servers:\",\" \",([^,\\]\\[]+)","chinese":"\"无法加载服务器：\",\" \",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load servers: \",([^,\\]\\[]+)","chinese":"\"无法加载服务器：\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t disconnect browser: \",([^,\\]\\[]+)","chinese":"\"无法断开浏览器：\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load permission rules from this session:\",\" \",([^,\\]\\[]+)","chinese":"\"无法从此会话加载权限规则：\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Settings file failed to load:\",\" \",([^,\\]\\[]+),\" —\",\" \",([^,\\]\\[]+),\"\\. Its settings, including permission rules, are not in effect\\.\"","chinese":"\"设置文件加载失败：\",\" \",$1,\" —\",\" \",$2,\"。其设置（包括权限规则）不会生效。\"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t remove the rule: \",([^,\\]\\[]+)","chinese":"\"无法移除规则：\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t add the rule: \",([^,\\]\\[]+)","chinese":"\"无法添加规则：\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Last \",([^,\\]\\[]+),\" · shares overlap\"","chinese":"\"最近 \",$1,\" · 与共享期重叠\"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"… \",([^,\\]\\[]+),\" more\"","chinese":"\"… 还有 \",$1,\" 条\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),\"Couldn’t search all files\\. Press Esc to close, then send\\.\"","chinese":"$1,\"无法搜索全部文件。按 Esc 关闭后再发送。\"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load status:\",\" \",([^,\\]\\[]+)","chinese":"\"无法加载状态：\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),\"Active · \",([^,\\]\\[]+)","chinese":"$1,\"使用中 · \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Stopping…\"","chinese":"\"停止中…\"","context":"prop:word","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Deleting…\"","chinese":"\"删除中…\"","context":"prop:busyLabel","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Updating…\"","chinese":"\"更新中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Turning on…\"","chinese":"\"开启中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Installing…\"","chinese":"\"安装中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Turning off…\"","chinese":"\"关闭中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Uninstalling…\"","chinese":"\"卸载中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Sending request…\"","chinese":"\"发送请求中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t reconnect\"","chinese":"\"无法重新连接\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t rewind code\"","chinese":"\"无法回滚代码\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t save the hook\"","chinese":"\"无法保存钩子\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t add the server\"","chinese":"\"无法添加服务器\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t remove the hook\"","chinese":"\"无法移除钩子\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load MCP servers\"","chinese":"\"无法加载 MCP 服务器\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t copy to clipboard\"","chinese":"\"无法复制到剪贴板\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t enable the server\"","chinese":"\"无法启用服务器\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t remove the server\"","chinese":"\"无法移除服务器\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t disable the server\"","chinese":"\"无法停用服务器\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Checking installed plugins…\"","chinese":"\"正在检查已安装的插件…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Turning it on and updating…\"","chinese":"\"正在开启并更新…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Refreshing the marketplace…\"","chinese":"\"正在刷新市场源…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t clear authentication\"","chinese":"\"无法清除认证\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Connecting to claude.ai/code…\"","chinese":"\"正在连接 claude.ai/code…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn't send your request · \"","chinese":"\"无法发送你的请求 · \"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t submit the OAuth code\"","chinese":"\"无法提交 OAuth 授权码\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t submit the callback URL\"","chinese":"\"无法提交回调 URL\"","context":"prop:onKeyDown","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Settings → Privacy & security → Microphone\"","chinese":"\"设置 → 隐私与安全 → 麦克风\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"An agent failed · Click to open the agent map\"","chinese":"\"有智能体失败 · 点击打开智能体地图\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t rewind code: No file checkpoint found\"","chinese":"\"无法回滚代码：未找到文件检查点\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Agents are working · Click to open the agent map\"","chinese":"\"智能体工作中 · 点击打开智能体地图\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"System Settings → Privacy & Security → Microphone\"","chinese":"\"系统设置 → 隐私与安全性 → 麦克风\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"An agent is waiting for your permission · Click to open the agent map\"","chinese":"\"有智能体正在等待你的授权 · 点击打开智能体地图\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Couldn’t rewind code: ([^,\"'`]{1,60}?)`","chinese":"`无法回滚代码：$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":2,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`The hook doesn’t run on ([^,\"'`]{1,60}?) while this field is filled\\.`","chinese":"`填写此字段后，钩子将不在 $1 时运行。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:warning","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Couldn’t add the rule: ([^,\"'`]{1,60}?)`","chinese":"`无法添加规则：$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Authenticating…\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"认证中…\",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:component","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Couldn’t restart Claude: ([^,\"'`]{1,60}?)`","chinese":"`无法重启 Claude：$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Couldn’t open the file: ([^,\"'`]{1,60}?)`","chinese":"`无法打开文件：$1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Moving…\"","chinese":"\"移动中…\"","context":"prop:edit","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Sending…\"","chinese":"\"发送中…\"","context":"prop:send","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Don’t ask\"","chinese":"\"不要询问\"","context":"prop:label","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Working · \"","chinese":"\"工作中 · \"","context":"prop:running","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Compacting…\"","chinese":"\"压缩中…\"","context":"prop:running","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Needs input · \"","chinese":"\"需要输入 · \"","context":"prop:waiting","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Don’t show again\"","chinese":"\"不再显示\"","context":"prop:close","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load cloud sessions.\"","chinese":"\"无法加载云端会话。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t remove the message. Try again.\"","chinese":"\"无法移除消息。请重试。\"","context":"prop:remove","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t send the message now. Try again.\"","chinese":"\"现在无法发送消息。请重试。\"","context":"prop:send","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t move the message to the message box. Try again.\"","chinese":"\"无法将消息移至输入框。请重试。\"","context":"prop:edit","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"If this happens again, turn off “Claude Code: New Look” in your user settings, then reload the window.\"","chinese":"\"如果再次发生，请在用户设置中关闭“Claude Code: New Look”，然后重新加载窗口。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"checking…\"","chinese":"\"检查中…\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The usage fix wasn’t fully sent. Open usage and try again.\"","chinese":"\"用量修复未完全发送。请打开用量页面重试。\"","context":"prop:showNotification","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Answering…\"","chinese":"\"回答中…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude’s request\"","chinese":"\"Claude 的请求\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Killed · exit 137\"","chinese":"\"已终止 · exit 137\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Writing the file…\"","chinese":"\"正在写入文件…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Crashed · exit 139\"","chinese":"\"已崩溃 · exit 139\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Writing the change…\"","chinese":"\"正在写入更改…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Timed out · exit 124\"","chinese":"\"已超时 · exit 124\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Writing the command…\"","chinese":"\"正在写入命令…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Teleporting session…\"","chinese":"\"正在传送会话…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Terminated · exit 143\"","chinese":"\"已终止 · exit 143\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Terminated · exit 144\"","chinese":"\"已终止 · exit 144\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Starting Claude Code…\"","chinese":"\"正在启动 Claude Code…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The file doesn’t exist.\"","chinese":"\"文件不存在。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The path doesn’t exist.\"","chinese":"\"路径不存在。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for permission…\"","chinese":"\"等待授权中…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for your answer…\"","chinese":"\"等待你的回答…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The folder doesn’t exist.\"","chinese":"\"文件夹不存在。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for your plugins…\"","chinese":"\"等待你的插件…\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Remote Control is active ·\"","chinese":"\"远程控制已开启 ·\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude Code couldn’t start.\"","chinese":"\"Claude Code 无法启动。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"You’re out of usage credits\"","chinese":"\"你的用量额度已用完\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"I don’t have code for this yet\"","chinese":"\"我还没有这部分的代码\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"✗ Sandbox settings not changed: \"","chinese":"\"✗ 沙盒设置未更改：\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"You’ve hit your monthly spend limit\"","chinese":"\"你已达到月度消费限额\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"It’s unclear what this would delete.\"","chinese":"\"不清楚这会删除什么。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude’s reply ended before the check.\"","chinese":"\"Claude 的回复在检查前就结束了。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t rewind: no checkpoint for this message\"","chinese":"\"无法回滚：此消息没有检查点\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude can’t see your code until you pick a repo\"","chinese":"\"选择仓库前 Claude 看不到你的代码\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"No response from the cloud session — the switch to \"","chinese":"\"云端会话无响应 — 切换到 \"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This command couldn’t be fully checked for deletes.\"","chinese":"\"此命令无法完整检查删除操作。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Context cleared · Earlier messages are in Session history\"","chinese":"\"上下文已清除 · 更早的消息在会话历史中\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The target comes from another command and can’t be checked first.\"","chinese":"\"目标来自另一条命令，无法预先检查。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load this session’s saved history, so it can’t be continued.\"","chinese":"\"无法加载此会话的已存历史，无法继续。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This file already exists. The diff tab can’t show its current contents.\"","chinese":"\"此文件已存在。diff 标签页无法显示其当前内容。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This folder isn’t trusted, so Claude Code doesn’t start a session here.\"","chinese":"\"此文件夹未受信任，因此 Claude Code 不会在此启动会话。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This folder isn’t trusted, so its CLAUDE.md and settings aren’t loaded.\"","chinese":"\"此文件夹未受信任，其 CLAUDE.md 和设置不会加载。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Model picker closed: Claude is working. Type /model again when it’s done.\"","chinese":"\"模型选择器已关闭：Claude 工作中。完成后再次输入 /model。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Turn off “Claude Code: New Look” in your user settings, then reload the window.\"","chinese":"\"在用户设置中关闭“Claude Code: New Look”，然后重新加载窗口。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The server or the connection failed. Continue from where you left off. This doesn’t approve anything new.\"","chinese":"\"服务器或连接失败。从上次中断处继续。这不会批准任何新内容。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Started in auto mode instead of bypass permissions · choose Bypass permissions in the mode menu to switch back\"","chinese":"\"以自动模式而非绕过权限验证启动 · 在模式菜单中选择“绕过权限验证”可切回\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"That session isn’t allowed to open here. Continue it on claude.ai, or in the terminal, editor or app where it was started.\"","chinese":"\"该会话不允许在此打开。请在 claude.ai 或其启动所在的终端、编辑器或应用中继续。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"That Remote Control session’s history can’t be opened here. Continue it on claude.ai, or in the terminal, editor or app where it was started.\"","chinese":"\"该远程控制会话的历史无法在此打开。请在 claude.ai 或其启动所在的终端、编辑器或应用中继续。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"That Remote Control session ran on this computer, but it is not in this window’s session list. Continue it on claude.ai, or in the terminal, editor or app where it was started.\"","chinese":"\"该远程控制会话曾在此电脑运行，但不在本窗口的会话列表中。请在 claude.ai 或其启动所在的终端、编辑器或应用中继续。\"","context":"neutral","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Working…\"","chinese":"\"工作中…\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Signing out…\"","chinese":"\"正在退出登录…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t sign out\"","chinese":"\"无法退出登录\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Rewind to before…\"","chinese":"\"回滚到…之前\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Show Claude’s version\"","chinese":"\"显示 Claude 的版本\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t show this dialog\"","chinese":"\"无法显示此对话框\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Looking for browser tabs…\"","chinese":"\"正在查找浏览器标签页…\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t show this question\"","chinese":"\"无法显示此问题\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t change the settings file\"","chinese":"\"无法更改设置文件\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Asking here doesn’t interrupt Claude.\"","chinese":"\"在此提问不会打断 Claude。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t show a message from another session\"","chinese":"\"无法显示来自另一会话的消息\"","context":"prop:title","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t load usage data because no session started in this folder\"","chinese":"\"无法加载用量数据：此文件夹中尚未启动过会话\"","context":"prop:component","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Finish signing in with your browser, then choose “Check connection”.\"","chinese":"\"在浏览器中完成登录，然后选择“检查连接”。\"","context":"prop:children","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This call seems to include or read your email address, so it didn’t run. You can run it yourself.\"","chinese":"\"此调用似乎包含或读取了你的电子邮箱地址，因此未运行。你可以自行运行。\"","context":"prop:words","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Nothing was sent: This session can’t continue on your current sign-in. You can sign in with the account or API key it began with, or start a new session. A copy sends this session’s earlier messages with your current sign-in.\"","chinese":"\"未发送任何内容：此会话无法在你当前的登录下继续。你可以用会话开始时的账户或 API key 重新登录，或开启新会话。副本会以你当前的登录发送此会话的早期消息。\"","context":"prop:sentence","deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.340，标记于 2026-12-09，2027-01-08 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"New messages in the cloud session don’t appear here\\.\",\" \",([^,\\]\\[]+)","chinese":"\"云端会话的新消息不会显示在此处。\",\" \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-09","expiresAt":"2027-01-08","missedIn":"2.1.340"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to manage plugins?\"","chinese":"\"前往终端管理插件？\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"After installing plugins, reload this extension to use them here.\"","chinese":"\"安装插件后，请重新加载扩展以在此使用。\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Never mind\"","chinese":"\"蒜鸟蒜鸟\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal\"","chinese":"\"在终端继续\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow all edits this session\"","chinese":"\"是的，允许本次会话中的所有编辑\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":" tool output`","chinese":" 工具输出`","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"After making changes, exit Claude in Terminal, and reload the IDE extension to use them here.\"","chinese":"\"修改后，请退出终端中的 Claude 并重新加载 IDE 扩展以使其生效。\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Connect\"","chinese":"\"连接\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Jupyter notebook detected\"","chinese":"\"检测到 Jupyter Notebook\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Notebook connected\"","chinese":"\"Notebook 已连接\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Disconnect notebook\"","chinese":"\"断开 Notebook\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Learn your next skill\"","chinese":"\"学习下一个技能\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Install and manage plugins\"","chinese":"\"安装和管理插件\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" to navigate\"","chinese":"\" 导航\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" to select\"","chinese":"\" 选择\"","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Restore\"","chinese":"\"还原\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Canceled.\"","chinese":"\"已取消。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Restore code\"","chinese":"\"回滚代码\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open transcript\"","chinese":"\"打开对话记录\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Copy session ID\"","chinese":"\"复制会话 ID\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Restore conversation\"","chinese":"\"恢复对话\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This is the new look.\"","chinese":"\"这是新版界面。\"","context":"prop:text","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Troubleshooting resources\"","chinese":"\"故障排除资源\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude Code has a new look.\"","chinese":"\"Claude Code 有了新界面。\"","context":"prop:text","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Restore code and conversation\"","chinese":"\"回滚代码和对话\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The path has unusual characters.\"","chinese":"\"路径含有异常字符。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The session will be forked. The code will be unchanged.\"","chinese":"\"将复刻此会话。代码保持不变。\"","context":"prop:description","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"“New Look” is on in Settings. A reload shows it, but interrupts Claude, stops background tasks, and clears unsent messages in this window.\"","chinese":"\"设置中已开启“新界面”。重新加载后生效，但会中断 Claude、停止后台任务，并清空此窗口中未发送的消息。\"","context":"prop:text","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude knows which file you're viewing in VS Code, and can see what's selected. Highlight code in the editor, then prompt Claude to edit it.\"","chinese":"\"Claude 知道你在 VS Code 中查看的文件，并能看到选中的内容。在编辑器中选中代码，然后让 Claude 修改。\"","context":"prop:description","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`U\\+([^,\"'`]{1,60}?) isn’t the character it looks like\\.`","chinese":"`U+$1 并不是它看起来那样的字符。`","regex":true,"flags":"g","context":"prop:title","hits":1,"risk":"medium","riskReason":"句中占位符","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for your permission\",([^,\\]\\[]+),\"\\. Answer it in the session's permission card\\.\"","chinese":"\"等待你的授权\",$1,\"。请在该会话的权限卡片中处理。\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"复数三元+静态段含介词/连词","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" and access to \",([^,\\]\\[]+)","chinese":"\" 以及对 \",$1,\" 的访问权限\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\", and access to \",([^,\\]\\[]+)","chinese":"\"，以及对 \",$1,\" 的访问权限\"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Closing…\"","chinese":"\"关闭中…\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Copy link\"","chinese":"\"复制链接\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Hide tools\"","chinese":"\"隐藏工具\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Bad response\"","chinese":"\"不好的回复\"","context":"prop:aria-label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Good response\"","chinese":"\"好的回复\"","context":"prop:aria-label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"VSCode Problems\"","chinese":"\"VSCode 问题\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"What to restore\"","chinese":"\"要还原的内容\"","context":"prop:aria-label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"has not changed\"","chinese":"\"未发生更改\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"VS Code problems\"","chinese":"\"VS Code 问题\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Learn how we use it\"","chinese":"\"了解我们如何使用它\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Learn your next skill →\"","chinese":"\"学习你的下一项技能 →\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" and all edits this session\"","chinese":"\" 以及本次会话的所有修改\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\", and all edits this session\"","chinese":"\"，以及本次会话的所有修改\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This edit can join two lines.\"","chinese":"\"此修改可以合并两行。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Learn how we use your feedback\"","chinese":"\"了解我们如何使用你的反馈\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The new text has CRLF line endings.\"","chinese":"\"新文本含有 CRLF 换行符。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Sign-in needed. Authenticate to connect.\"","chinese":"\"需要登录。请先认证以连接。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Lines can join if this edit starts mid-line.\"","chinese":"\"如果此修改从行中间开始，行可能会合并。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Select a message to restore the code and/or conversation from that point.\"","chinese":"\"选择一条消息，从该点还原代码和/或对话。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Every command Claude runs must run in the sandbox, unless its pattern is excluded below.\"","chinese":"\"Claude 运行的每条命令都必须在沙盒中运行，除非其模式已在下方排除。\"","context":"prop:children","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The plan was not approved because auto mode is not available right now, and it is the only mode that can carry out a plan in this window. You can try again later, or keep planning.\"","chinese":"\"计划未获批准，因为自动模式当前不可用，而它是此窗口中唯一能执行计划的模式。你可以稍后重试，或继续规划。\"","context":"prop:showNotification","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),([^,\\]\\[]+),\" to navigate\"","chinese":"$1,$2,\" 导航\"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":2,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),\" to select\"","chinese":"$1,\" 选择\"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":2,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"You've \",([^,\\]\\[]+),\"!\"","chinese":"\"你已经 \",$1,\"！\"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Learn your next skill\",([^,\\]\\[]+)","chinese":"\"学习你的下一项技能\",$1","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),\" /\",\" \",([^,\\]\\[]+),\" tokens \\(\",([^,\\]\\[]+),\"%\\)\"","chinese":"$1,\" /\",\" \",$2,\" tokens（\",$3,\"%）\"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"View tools \\(\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"\"查看工具（\",$1,$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`The whole session as plain text, ([^,\"'`]{1,60}?) characters\\.`","chinese":"`整个会话的纯文本，共 $1 个字符。`","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Thanks for your feedback\",\" · \",([^,\\]\\[]+)","chinese":"\"感谢你的反馈\",\" · \",$1","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"([^,\\]\\[]+),\" to\",\" \",([^,\\]\\[]+)","chinese":"$1,\" 至\",\" \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元+静态段含介词/连词","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Exit code \",([^,\\]\\[]+),\" \",([^,\\]\\[]+)","chinese":"\"退出码 \",$1,\" \",$2","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Terminal opened\"","chinese":"\"终端已打开\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Couldn’t sign in\"","chinese":"\"无法登录\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Refresh and continue\"","chinese":"\"刷新并继续\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Run hidden characters?\"","chinese":"\"运行隐藏字符命令？\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue without refreshing\"","chinese":"\"不刷新继续\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Diagnostics: VSCode Problems\"","chinese":"\"诊断：VSCode 问题\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Diagnostics: VS Code problems\"","chinese":"\"诊断：VS Code 问题\"","context":"prop:component","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"That Enter didn’t send. Press Enter again to send the message.\"","chinese":"\"刚才的 Enter 没有发送。再按一次 Enter 发送消息。\"","context":"prop:SPARE_ENTER_NOTICE","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Enter ignored: A request is waiting. Press Enter again to send the message.\"","chinese":"\"Enter 已忽略：有请求等待中。再按一次 Enter 发送消息。\"","context":"prop:FIRST_ENTER_NOTICE","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`Saved to ([^,\"'`]{1,60}?) settings\\. If the change is not shown yet, Claude Code is still re-reading its settings; reopen this dialog to check\\.`","chinese":"`已保存到 $1 设置。如果尚未显示更改，说明 Claude Code 仍在重新读取设置；重新打开此对话框检查。`","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"`None is working · ([^,\"'`]{1,60}?)`","chinese":"`无正在运行的 · $1`","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1,"deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Reload later\"","chinese":"\"稍后重新加载\"","context":"prop:close","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Create group\"","chinese":"\"创建分组\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Move to group\"","chinese":"\"移动到分组\"","context":"prop:label","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Nothing was sent: this session can’t continue on your current sign-in. To continue it here, sign in again with the account or API key it began with, or start a new session. A copy sends this session’s earlier messages with your current sign-in.\"","chinese":"\"未发送任何内容：此会话无法在你当前的登录下继续。要在此继续，请用会话开始时的账户或 API key 重新登录，或开启新会话。副本会以你当前的登录发送此会话的早期消息。\"","context":"prop:sentence","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Show earlier lines\"","chinese":"\"显示更早的行\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open in a terminal\"","chinese":"\"在终端中打开\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open in this window\"","chinese":"\"在此窗口打开\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"A request is waiting.\"","chinese":"\"有请求等待中。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open in Claude Desktop\"","chinese":"\"在 Claude Desktop 中打开\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Key ignored. History is open.\"","chinese":"\"按键已忽略。历史面板已打开。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open in another VS Code window\"","chinese":"\"在另一个 VS Code 窗口中打开\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Open in another Claude process\"","chinese":"\"在另一个 Claude 进程中打开\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Tap ignored. Tap elsewhere first.\"","chinese":"\"点击已忽略。请先点击其他位置。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Click to change where this is saved\"","chinese":"\"点击更改保存位置\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Click ignored. Move away, then click.\"","chinese":"\"点击已忽略。请先移开，再点击。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Too soon. Press it again in a second.\"","chinese":"\"太快了。请稍候再按一次。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Hidden while this folder isn’t trusted\"","chinese":"\"此文件夹未受信任时隐藏\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Key ignored. Pause, then press it again.\"","chinese":"\"按键已忽略。稍候再按一次。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Key ignored. Click, or press Shift+Tab, then Tab.\"","chinese":"\"按键已忽略。点击，或按 Shift+Tab 再按 Tab。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for your permission: see the request below\"","chinese":"\"等待你的授权：见下方请求\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Can’t copy this response while this folder isn’t trusted.\"","chinese":"\"此文件夹未受信任时无法复制回复。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude has finished a plan and is waiting for your review.\"","chinese":"\"Claude 已完成计划，正在等待你审查。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Waiting for your permission, and so is an agent it started: see the request below\"","chinese":"\"等待你的授权，它启动的智能体也在等待：见下方请求\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Enter ignored: Find lost the keyboard. You can reopen Find, type, or click the message box.\"","chinese":"\"Enter 已忽略：查找失去焦点。可重新打开查找、输入，或点击输入框。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Restored files go back whole, losing later changes by anyone. Bash changes to other files are not undone.\"","chinese":"\"还原的文件整体回退，会丢失之后任何人的修改。对其他文件的 Bash 更改不会被撤销。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The window reloaded during plan mode, and plan mode is now off, so Claude did not continue on its own. To keep planning, choose Plan in the mode menu before you send your next message.\"","chinese":"\"计划模式期间窗口重新加载，计划模式现已关闭，Claude 未自行继续。要继续规划，请在发送下一条消息前在模式菜单中选择“计划”。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.339，标记于 2026-12-08，2027-01-07 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"The editor restarted its extensions during plan mode, and plan mode is now off, so Claude did not continue on its own. To keep planning, choose Plan in the mode menu before you send your next message.\"","chinese":"\"计划模式期间编辑器重启了扩展，计划模式现已关闭，Claude 未自行继续。要继续规划，请在发送下一条消息前在模式菜单中选择“计划”。\"","context":"neutral","deprecatedSince":"2026-12-08","expiresAt":"2027-01-07","missedIn":"2.1.339"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Edit automatically\"","chinese":"\"自动编辑\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Ask Claude for help\"","chinese":"\"向 Claude 寻求帮助\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, and auto-accept\"","chinese":"\"是的，自动接受\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will explore the code and present a plan before editing\"","chinese":"\"Claude 将先探索代码并在编辑前出具方案\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Modes\"","chinese":"\"模式\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will not ask for approval before running potentially dangerous commands\"","chinese":"\"Claude 在运行潜在危险命令前不会征求您的同意\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will ask before edits and most commands\"","chinese":"\"Claude 在执行编辑和大多数命令前会先请求确认\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will edit and delete project files without asking\"","chinese":"\"Claude 将直接编辑和删除项目文件，无需请求确认\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.335，标记于 2026-12-04，2027-01-03 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will run actions it judges lower-risk, block the rest, and rarely ask\"","chinese":"\"Claude 将运行其判定为低风险的操作，拦截其余操作，且极少请求确认\"","deprecatedSince":"2026-12-04","expiresAt":"2027-01-03","missedIn":"2.1.335"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Ask before edits\"","chinese":"\"修改前询问\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Use planning mode to talk through big changes before a commit. Press\"","chinese":"\"在提交代码前，使用计划模式讨论重大变更。按下\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"to cycle between modes.\"","chinese":"\"以切换模式。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Prefer the Terminal experience?\"","chinese":"\"更倾向于终端体验？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Switch back in Settings.\"","chinese":"\"可在设置中切回。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Files & Folders\"","chinese":"\"文件和文件夹\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Remote server is not connected\"","chinese":"\"远程服务器未连接\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Filter actions…\"","chinese":"\"过滤操作…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Attach file…\"","chinese":"\"添加文件…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Mention file from this project…\"","chinese":"\"引用此项目中的文件…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"MCP status\"","chinese":"\"MCP 状态\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"General config…\"","chinese":"\"通用配置…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Connect new sessions to claude.ai/code automatically so you can view and control them from the web.\"","chinese":"\"自动将新会话连接至 claude.ai/code，以便您在网页端查看和控制。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Extended thinking is on\"","chinese":"\"深度思考已开启\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Extended thinking is off\"","chinese":"\"深度思考已关闭\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Account & usage…\"","chinese":"\"账户与用量…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Switch model…\"","chinese":"\"切换模型…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Manage MCP servers\"","chinese":"\"管理 MCP 服务器\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to change output style?\"","chinese":"\"前往终端更改输出样式？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"After changing your output style in Terminal and reloading this extension, you'll be able to use it here.\"","chinese":"\"在终端修改输出样式并重载扩展后，即可在此生效。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to configure agents?\"","chinese":"\"前往终端配置智能体？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Once agents are configured in Terminal, you can reload this extension and ask Claude to use them here.\"","chinese":"\"在终端配置完成后，重载扩展即可在此调用智能体。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to configure hooks?\"","chinese":"\"前往终端配置 Hooks？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Once hooks are configured in this repository, they'll be active in your IDE, too.\"","chinese":"\"在此仓库配置 Hooks 后，它们也会在 IDE 中生效。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to edit memory?\"","chinese":"\"前往终端编辑记忆内容？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Once configured, memories will be picked up by Claude Code here in your IDE.\"","chinese":"\"配置完成后，Claude Code 将在 IDE 中同步你的记忆内容。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to manage permissions?\"","chinese":"\"前往终端管理权限？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Permission settings are shared between Terminal and this IDE.\"","chinese":"\"权限设置在终端与 IDE 之间共享。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"No running MCP servers.\"","chinese":"\"没有运行中的 MCP 服务器。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Clear conversation\"","chinese":"\"清空对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"New conversation\"","chinese":"\"新建对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Resume conversation\"","chinese":"\"恢复对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Flag model behavior (internal)\"","chinese":"\"标记模型行为 (内部)\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Report model issues to the research team\"","chinese":"\"向研究团队报告模型问题\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Share with team (internal)\"","chinese":"\"分享给团队 (内部)\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Share conversation with team members\"","chinese":"\"与团队成员分享对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Reset onboarding [internal]\"","chinese":"\"重置新手引导 [内部]\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"to automatically approve code edits\"","chinese":"\"以自动批准代码修改\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Use Claude Code in the terminal to configure MCP servers. They’ll work here, too!\"","chinese":"\"在终端中使用 Claude Code 配置 MCP 服务器，设置也会在此处生效！\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Past conversations\"","chinese":"\"历史对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Past Conversations\"","chinese":"\"历史对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"Claude is requesting permission to use","chinese":"Claude 正在请求使用权限","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will edit your selected text or the whole file. Click, or press Shift+Tab, to switch modes.\"","chinese":"\"Claude 将编辑选中的文本或整个文件。点击或按 Shift+Tab 切换模式。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will explore the code and present a plan before editing. Click, or press Shift+Tab, to switch modes.\"","chinese":"\"Claude 将探索代码并在编辑前提供方案。点击或按 Shift+Tab 切换模式。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude Code will not ask for your approval before running potentially dangerous commands.\"","chinese":"\"Claude Code 在执行潜在危险命令前将不再请求您的批准。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will ask before each edit. Click, or press Shift+Tab, to switch modes.\"","chinese":"\"Claude 将在每次编辑前进行询问。点击或按 Shift+Tab 切换模式。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"Not showing Claude your current file selection","chinese":"不向 Claude 显示当前选中的文件","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":". Click to attach.","chinese":"。点击以附加。","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"View account info and usage limits\"","chinese":"\"查看账户信息和使用限制\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Continue in Terminal to manage MCPs?\"","chinese":"\"是否在终端中继续管理 MCP？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Manage MCP Servers\"","chinese":"\"管理 MCP 服务器\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"You can use the \"","chinese":"\"您可以运行 \"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\" command-line tool to configure system-wide or private servers.\"","chinese":"\" 命令行工具，来配置系统级或私有服务器。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Once configured, MCPs will be reflected in your IDE, too.\"","chinese":"\"配置完成后，MCP 也会在您的 IDE 中生效。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"How do you want to log in?\"","chinese":"\"请选择登录方式\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Use your Claude Pro, Team, or Enterprise subscription\"","chinese":"\"使用您的 Claude Pro、Team 或 Enterprise 订阅\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Pay for API usage through your Console account\"","chinese":"\"通过您的 Console 账户按 API 使用量付费\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Prefer the terminal experience?\"","chinese":"\"更倾向于终端操作体验？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Enable plugin (will load on next restart)\"","chinese":"\"启用插件（下次重启后加载）\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Uninstall plugin\"","chinese":"\"卸载插件\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Make sure you trust a plugin before installing, updating, or using it. Anthropic does not control what MCP servers, files, or other software are included in plugins and cannot verify that they will work as intended or that they won't change.\"","chinese":"\"在安装、更新或使用插件之前，请确保您信任该插件。Anthropic 不控制插件中包含的 MCP 服务器、文件或其他软件，也无法验证它们是否按预期工作或是否会改变。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to load marketplaces: \"","chinese":"\"加载市场失败：\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"A new forked conversation will be created after rewinding.\"","chinese":"\"回滚后将创建一个新的复刻对话。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Rewinding does not affect files edited manually or via bash.\"","chinese":"\"回滚不会影响手动编辑或通过 bash 编辑的文件。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to rewind code: No file checkpoint found\"","chinese":"\"回滚代码失败：未找到文件检查点\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to fork conversation: Unknown session id\"","chinese":"\"复刻对话失败：未知会话 ID\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Installing plugin \\u201C\"","chinese":"\"正在安装插件 \\u201C\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"\\u201D requires adding a new marketplace source: \"","chinese":"\"\\u201D 需要添加新的市场源：\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Add Marketplace & Continue\"","chinese":"\"添加市场源并继续\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to load plugins: \"","chinese":"\"加载插件失败：\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Auth method\"","chinese":"\"认证方法\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Allow this bash command?\"","chinese":"\"是否允许此 bash 命令？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Today\"","chinese":"\"今天\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yesterday\"","chinese":"\"昨天\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Past week\"","chinese":"\"上周\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Past month\"","chinese":"\"上月\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Older\"","chinese":"\"更早的\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow \",([\\w\\[\\].]+),\" for \",([\\w.]+)","chinese":"\"是的，允许 \",$1,\" 用于 \",$2","regex":true,"flags":"g","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow \",([\\w\\[\\].]+),\" and \",([\\w\\[\\].]+),\" for\",\" \",([\\w.]+)","chinese":"\"是的，允许 \",$1,\" 和 \",$2,\" 用于 \",$3","regex":true,"flags":"g","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow \",([\\w\\[\\].]+),\" and \",([\\w\\[\\].-]+),\" \",\"more for \",([\\w.]+)","chinese":"\"是的，允许 \",$1,\" 和另外 \",$2,\" 个，用于 \",$3","regex":true,"flags":"g","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow access to \",([\\w\\[\\].]+),\" for \",([\\w.]+)","chinese":"\"是的，允许访问 \",$1,\" 用于 \",$2","regex":true,"flags":"g","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow access to \",([\\w\\[\\].]+),\" directories for\",\" \",([\\w.]+)","chinese":"\"是的，允许访问 \",$1,\" 个目录，用于 \",$2","regex":true,"flags":"g","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"From command line arguments\"","chinese":"\"从命令行参数中\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Toggle fast mode (Opus 4.6 only)\"","chinese":"\"切换快速模式 (仅限 Opus 4.6)\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Toggle fast mode for faster responses (Opus only)\"","chinese":"\"切换快速模式以获取更快的回复 (仅限 Opus)\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Toggle fast mode for faster responses (Opus 4.6 only)\"","chinese":"\"开启快速模式以获得更快的响应 (仅限 Opus 4.6)\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will ask for approval before making each edit\"","chinese":"\"Claude 在进行每项编辑前都会要求手动审核\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":". Click to change, or press Shift+Tab to cycle.","chinese":"。点击修改，或按 Shift+Tab 循环切换。","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will edit your selected text or the whole file\"","chinese":"\"Claude 将编辑您选中的文本或整个文件\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Upload from computer\"","chinese":"\"从电脑上传\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Add context\"","chinese":"\"添加上下文\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Add files or folders to the conversation\"","chinese":"\"向上下文中添加文件或文件夹\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Click a position to set effort level\"","chinese":"\"点击位置以设置思考强度\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Upload a file to include in conversation\"","chinese":"\"上传文件并将其加入当前上下文\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Start a new conversation\"","chinese":"\"开启新会话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Configure custom agents\"","chinese":"\"配置自定义 Agent\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Set up event hooks\"","chinese":"\"设置事件钩子 (Hooks)\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Manage Claude's memory\"","chinese":"\"管理 Claude 的记忆\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Manage permission settings\"","chinese":"\"管理权限设置\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Log in with a different account\"","chinese":"\"使用其他账号登录\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Channelling\"","chinese":"\"正在调动知识\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Musing\"","chinese":"\"正在沉思\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Philosophising\"","chinese":"\"正在思辨\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Scheming\"","chinese":"\"正在策划方案\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Unravelling\"","chinese":"\"正在揭开逻辑\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Review the plan above and decide whether to proceed\"","chinese":"\"请审核以上计划并决定是否继续\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will automatically choose the best permission mode for each task\"","chinese":"\"Claude 将为每个任务自动选择最佳权限模式\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Ask before editing\"","chinese":"\"编辑前询问\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Ultracode - xhigh + workflows\"","chinese":"\"Ultracode - 极高 + 工作流\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"By default, Claude asks you before editing a file. Press Shift-Tab or click the mode picker to switch to Auto-Accept mode. Then, send a prompt and watch Claude edit without stopping!\"","chinese":"\"默认情况下，Claude 会在编辑文件前询问您。按 Shift+Tab 或点击模式选择器切换到自动接受模式，然后发送提示，即可观看 Claude 不间断地编辑！\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Press Shift-Tab twice, or click the mode picker twice, to cycle into Plan Mode. This forces Claude to write a detailed plan before it can edit any code.\"","chinese":"\"按两次 Shift+Tab 或点击两次模式选择器，切换到计划模式。此模式会强制 Claude 在编辑代码前先撰写详细计划。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude will approve actions that pass a safety check and pause for anything risky\"","chinese":"\"Claude 将自动放行通过安全检查的操作，并在遇到风险时暂停\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Allow fetching this url?\"","chinese":"\"是否允许获取此 URL？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Allow this \"","chinese":"\"允许此 \"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Reject\"","chinese":"\"拒绝\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Reject Inline Edit\"","chinese":"\"拒绝内联编辑\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"This model's safeguards flagged this message. This sometimes happens with safe, normal conversations.\"","chinese":"\"此模型的安全防护标记了此消息。这种情况有时会发生在安全的正常对话中。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"When safety measures flag a message, automatically switch to a different model to keep chatting. When off, your session will pause instead.\"","chinese":"\"当安全措施标记某条消息时，自动切换到其他模型以继续对话。关闭此选项后，会话将暂停。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"No MCP servers configured.\"","chinese":"\"未配置 MCP 服务器。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Not authenticated\"","chinese":"\"未认证\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to clear authentication\"","chinese":"\"清除认证失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to disable server\"","chinese":"\"禁用服务器失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to enable server\"","chinese":"\"启用服务器失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to load MCP servers\"","chinese":"\"加载 MCP 服务器失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to reconnect\"","chinese":"\"重新连接失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to submit callback URL\"","chinese":"\"提交回调 URL 失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Create Worktree Session\"","chinese":"\"创建工作树（Worktree）会话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Worktree Name\"","chinese":"\"工作树（Worktree）名称\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"New worktree name\"","chinese":"\"新工作树（Worktree）名称\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Name is required\"","chinese":"\"名称为必填项\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"A new Git worktree will be created in a sibling directory\"","chinese":"\"将在同级目录中创建新的 Git 工作树（Worktree）\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Enter worktree name\"","chinese":"\"输入工作树（Worktree）名称\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to create worktree\"","chinese":"\"创建工作树（Worktree）失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Create\"","chinese":"\"创建\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Creating worktree…\"","chinese":"\"正在创建工作树（Worktree）…\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Checking working directory\"","chinese":"\"正在检查工作目录\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Microphone access denied\"","chinese":"\"麦克风访问被拒绝\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Add browser tabs to the conversation\"","chinese":"\"将浏览器标签页添加到对话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Remote Control connected\"","chinese":"\"远程控制已连接\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Disconnect Remote Control\"","chinese":"\"断开远程控制\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"How can I do better? We would love to hear your feedback!\"","chinese":"\"如何改进？我们期待您的反馈！\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Can I ask for a favor?\"","chinese":"\"能帮个忙吗？\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Sure!\"","chinese":"\"当然！\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"What? No!\"","chinese":"\"什么？不！\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Thank you very much for the feedback!\"","chinese":"\"非常感谢您的反馈！\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Give feedback\"","chinese":"\"提供反馈\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Write review\"","chinese":"\"撰写评价\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Rate Claude Code\"","chinese":"\"为 Claude Code 评分\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Usage tracking is only available for Claude AI subscribers.\"","chinese":"\"用量追踪仅对 Claude AI 订阅用户可用。\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Included in your plan limits\"","chinese":"\"包含在您的计划限额内\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Failed to load usage data\"","chinese":"\"加载使用数据失败\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"No attribution data yet - accumulates as you use Claude\"","chinese":"\"暂无归属数据——使用 Claude 后会逐步积累\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Approximate, based on local sessions on this machine - does not include other devices or claude.ai\"","chinese":"\"基于本机本地会话的近似值，不包含其他设备或 claude.ai\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"No web sessions yet\"","chinese":"\"暂无 Web 会话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Delete session\"","chinese":"\"删除会话\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Restart the onboarding flow\"","chinese":"\"重新开始新手引导\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"View output logs\"","chinese":"\"查看输出日志\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Claude’s Plan \"","chinese":"\"Claude 的计划 \"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"@@@2016-12-02 更新@@@\"","chinese":"\"\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
    ],
};

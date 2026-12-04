/*!
 * Claude Code 内置汉化规则
 * 本文件由 scripts/extract-ast.js 于 2026-12-04 自动生成，可整体重新生成；
 * 但 chinese 字段的人工填写会被保留，请放心编辑翻译内容。
 *
 * 提取来源: Claude Code 2.1.335 webview/index.js（AST 语义锚点提取）
 * 目录版本: 1.0.0    规则总数: 1663
 *   生效: 377    保留期(未命中): 169    待翻译: 1117
 *
 * 生命周期说明：
 *   - 规则在扫描中未命中时进入"保留期"（默认 30 天），注释中标注标记日期与到期日期；
 *     到期自动移除并写入 scripts/out/expired.json 审计清单。
 *   - 保留期内旧版本 Claude Code 仍可命中这些规则，不会因升级汉化包而漏翻。
 *   - 若原文在到期前重新出现，规则自动回到"生效"区。
 */
module.exports = {
    version: "1.0.0",
    description: "Claude Code 内置汉化规则",
    updatedAt: "2026-12-04",
    translations: [
        // ================= 生效规则（377 条） =================
        {"original":"Tired of repeating yourself? Tell Claude to remember what you’ve told it using CLAUDE.md.","chinese":"无需重复指令。通过 CLAUDE.md 记录已知信息，让 Claude 拥有持久记忆。"},
        {"original":"\"Ready to code?\"","chinese":"\"准备好开始写代码了吗？\""},
        {"original":"\"Let's write something worth deploying.\"","chinese":"\"别写烂代码了，写点能跑上线的吧。\""},
        {"original":"\"// TODO: Everything. Let’s start.\"","chinese":"\"// TODO: 万事待兴。开始吧。\""},
        {"original":"\"Type /model to pick the right tool for the job.\"","chinese":"\"输入 /model 为当前任务选择合适的工具。\""},
        {"original":"\"Highlight any text and press\"","chinese":"\"选中文本并按下\""},
        {"original":"\"to chat about it\"","chinese":"\"来讨论它。\""},
        {"original":"\"Make a CLAUDE.md file for instructions Claude will read every single time.\"","chinese":"\"创建一个 CLAUDE.md 文件，用于存放 Claude 每次都会读取的指令。\""},
        {"original":"\"You’ve come to the absolutely right place!\"","chinese":"\"你绝对找对地方了！\""},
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
        {"original":"\"Thinking…\"","chinese":"\"深度思考…\""},
        {"original":"\"Drop to attach as context\"","chinese":"\"拖拽至此作为上下文引用\""},
        {"original":"\"Loading…\"","chinese":"\"加载中…\""},
        {"original":"\"Account & Usage\"","chinese":"\"账户与用量\""},
        {"original":"\"Queue another message…\"","chinese":"\"排队发送下一条消息…\""},
        {"original":"to attach selected text","chinese":"以附加选中文本"},
        {"original":"to focus or unfocus Claude","chinese":"以聚焦或取消聚焦 Claude 窗口"},
        {"original":"\"Ask Claude to edit…\"","chinese":"\"请求 Claude 进行编辑…\""},
        {"original":"\"Plugins\"","chinese":"\"插件\""},
        {"original":"\"Continue in Terminal to manage plugins?\"","chinese":"\"前往终端管理插件？\""},
        {"original":"\"After installing plugins, reload this extension to use them here.\"","chinese":"\"安装插件后，请重新加载扩展以在此使用。\""},
        {"original":"\"Output styles\"","chinese":"\"输出样式\""},
        {"original":"\"Hooks\"","chinese":"\"钩子\""},
        {"original":"\"Memory\"","chinese":"\"记忆\""},
        {"original":"\"Permissions\"","chinese":"\"权限管理\""},
        {"original":"\"Loading MCP servers…\"","chinese":"\"正在加载 MCP 服务器…\""},
        {"original":"\"Untitled\"","chinese":"\"无标题\""},
        {"original":"\"Search sessions…\"","chinese":"\"搜索会话…\""},
        {"original":"\"Switch account\"","chinese":"\"切换账户\""},
        {"original":"\"Report a problem\"","chinese":"\"报告问题\""},
        {"original":"\"Show command menu (/)\"","chinese":"\"显示命令菜单 (/)\""},
        {"original":"\"Adding…\"","chinese":"\"正在添加…\""},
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
        {"original":"\"GitHub repo, URL, or path…\"","chinese":"\"GitHub 仓库、URL 或路径…\""},
        {"original":"\"Refresh marketplace\"","chinese":"\"刷新市场\""},
        {"original":"\"Remove marketplace\"","chinese":"\"移除市场\""},
        {"original":"\"Removing…\"","chinese":"\"正在移除…\""},
        {"original":"\"Install\"","chinese":"\"安装\""},
        {"original":"\"Installed\"","chinese":"\"已安装\""},
        {"original":"\"Search plugins…\"","chinese":"\"搜索插件…\""},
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
        {"original":"\"Loading marketplaces…\"","chinese":"\"正在加载市场…\""},
        {"original":"\"Close dialog\"","chinese":"\"关闭对话框\""},
        {"original":"\"Restart Claude to apply plugin changes\"","chinese":"\"重启 Claude 以应用插件更改\""},
        {"original":"\"Restart\"","chinese":"\"重启\""},
        {"original":"\"Fork and rewind\"","chinese":"\"复刻并回滚\""},
        {"original":"\"Rewind code\"","chinese":"\"回滚代码\""},
        {"original":"\"Continue\"","chinese":"\"继续\""},
        {"original":"\"Rewind\"","chinese":"\"回滚\""},
        {"original":"\"Never mind\"","chinese":"\"蒜鸟蒜鸟\""},
        {"original":"\"Checking code changes…\"","chinese":"\"正在检查代码更改…\""},
        {"original":"\"Code rewind successful\"","chinese":"\"回滚代码成功\""},
        {"original":"\"Message actions\"","chinese":"\"消息操作\""},
        {"original":"\"Loading plugins…\"","chinese":"\"正在加载插件…\""},
        {"original":"\"Adding marketplace…\"","chinese":"\"正在添加市场源…\""},
        {"original":"\"Loading available plugins…\"","chinese":"\"正在加载可用插件…\""},
        {"original":"\"Select a model\"","chinese":"\"请选择一个模型\""},
        {"original":"\"No models available\"","chinese":"\"没有可用模型\""},
        {"original":"\"Loading models…\"","chinese":"\"正在加载模型…\""},
        {"original":"\"Account\"","chinese":"\"账户\""},
        {"original":"\"Email\"","chinese":"\"邮箱\""},
        {"original":"\"Organization\"","chinese":"\"组织\""},
        {"original":"\"Plan\"","chinese":"\"计划\""},
        {"original":"\"Usage\"","chinese":"\"使用情况\""},
        {"original":"\"Session (5hr)\"","chinese":"\"会话（5 小时）\""},
        {"original":"\"Weekly (7 day)\"","chinese":"\"每周（7 天）\""},
        {"original":"\"Weekly Sonnet\"","chinese":"\"每周 Sonnet 模型\""},
        {"original":"\"Loading usage data…\"","chinese":"\"正在加载使用数据…\""},
        {"original":"\"Continue in Terminal\"","chinese":"\"在终端继续\""},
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
        {"original":"\"Yes, allow all edits this session\"","chinese":"\"是的，允许本次会话中的所有编辑\""},
        {"original":"\"this project (just you)\"","chinese":"\"此项目（仅限你）\""},
        {"original":"\"all projects\"","chinese":"\"所有项目\""},
        {"original":"\"this project (shared)\"","chinese":"\"此项目（共享）\""},
        {"original":"\"this session\"","chinese":"\"此会话\""},
        {"original":"\"Saves to .claude/settings.local.json (gitignored)\"","chinese":"\"保存到 .claude/settings.local.json（git 忽略）\""},
        {"original":"\"Saves to ~/.claude/settings.json\"","chinese":"\"保存到 ~/.claude/settings.json\""},
        {"original":"\"Saves to .claude/settings.json (shared with team)\"","chinese":"\"保存到 .claude/settings.json（共享团队）\""},
        {"original":"\"Only for this session (not saved)\"","chinese":"\"仅对这个会话（未保存）\""},
        {"original":" tool output`","chinese":" 工具输出`"},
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
        {"original":"\"After making changes, exit Claude in Terminal, and reload the IDE extension to use them here.\"","chinese":"\"修改后，请退出终端中的 Claude 并重新加载 IDE 扩展以使其生效。\""},
        {"original":"\"Learn more about MCP\"","chinese":"\"了解更多关于 MCP 的信息\""},
        {"original":"\"Not Specified\"","chinese":"\"未指定\""},
        {"original":"\"Authenticate\"","chinese":"\"认证\""},
        {"original":"\"Authenticated successfully\"","chinese":"\"认证成功\""},
        {"original":"\"Authenticating…\"","chinese":"\"正在认证…\""},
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
        {"original":"\"Can’t switch branches\"","chinese":"\"无法切换分支（Branch）\""},
        {"original":"\"This session was started on a different branch. Switch to continue with the original context.\"","chinese":"\"此会话在不同的分支（Branch）上启动。切换以继续使用原始上下文。\""},
        {"original":"\"Voice dictation\"","chinese":"\"语音听写\""},
        {"original":"\"Tap or hold to record\"","chinese":"\"点击或长按以录音\""},
        {"original":"\"Stop recording\"","chinese":"\"停止录音\""},
        {"original":"\"Browser connected\"","chinese":"\"浏览器已连接\""},
        {"original":"\"Connect\"","chinese":"\"连接\""},
        {"original":"\"Disconnect browser\"","chinese":"\"断开浏览器\""},
        {"original":"\"Browse the web\"","chinese":"\"浏览网页\""},
        {"original":"\"Jupyter notebook detected\"","chinese":"\"检测到 Jupyter Notebook\""},
        {"original":"\"Notebook connected\"","chinese":"\"Notebook 已连接\""},
        {"original":"\"Disconnect notebook\"","chinese":"\"断开 Notebook\""},
        {"original":"\"How is Claude doing this session?\"","chinese":"\"Claude 在本次会话中表现如何？\""},
        {"original":"\"Thanks for the feedback!\"","chinese":"\"感谢您的反馈！\""},
        {"original":"\"Send feedback and keep planning\"","chinese":"\"发送反馈并继续规划\""},
        {"original":"\"Dismiss survey\"","chinese":"\"关闭调查\""},
        {"original":"\"What’s contributing to your limits usage?\"","chinese":"\"什么在消耗您的限额？\""},
        {"original":"\"% of usage\"","chinese":"\"使用百分比\""},
        {"original":"\"Skills, subagents, plugins, and MCP servers\"","chinese":"\"技能、子代理、插件和 MCP 服务器\""},
        {"original":"\"for a limited time\"","chinese":"\"限时\""},
        {"original":"\"Click to compact now.\"","chinese":"\"点击立即压缩。\""},
        {"original":"\"No sessions yet\"","chinese":"\"暂无会话\""},
        {"original":"\"Loading sessions…\"","chinese":"\"正在加载会话…\""},
        {"original":"\"Rename session\"","chinese":"\"重命名会话\""},
        {"original":"\"Learn your next skill\"","chinese":"\"学习下一个技能\""},
        {"original":"\"Install and manage plugins\"","chinese":"\"安装和管理插件\""},
        {"original":"\"Claude’s Plan\"","chinese":"\"Claude 的计划\""},
        {"original":"\"Filter commands…\"","chinese":"\"筛选命令…\""},
        {"original":"\"Attach file\"","chinese":"\"附加文件\""},
        {"original":"\"Upload a file to include in your message\"","chinese":"\"上传文件以添加到您的消息中\""},
        {"original":"\"Attach files from your computer\"","chinese":"\"从您的电脑附加文件\""},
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
        {"original":"\"Ultracode\"","chinese":"\"Ultracode\""},
        {"original":"\"Attach file\"","chinese":"\"附加文件\""},
        {"original":"\"Mention file\"","chinese":"\"引用文件\""},
        {"original":"\"Add files or folders to your message\"","chinese":"\"将文件或文件夹添加到您的消息中\""},
        {"original":"\"Auto-memory\"","chinese":"\"自动记忆\""},
        {"original":"\" to navigate\"","chinese":"\" 导航\""},
        {"original":"\" to navigate · \"","chinese":"\" 导航 · \""},
        {"original":"\" to select\"","chinese":"\" 选择\""},
        {"original":"\" to select · \"","chinese":"\" 选择 · \""},
        {"original":"\" to close\"","chinese":"\" 关闭\""},
        {"original":"\"to close\"","chinese":"\"关闭\""},

        // ================= 保留期（169 条，未命中，到期自动移除） =================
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
        {"original":"\"Agents\"","chinese":"\"智能体\"","deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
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
        {"original":"\"Yes, allow \",([\\w\\[\\].]+),\" for \",([\\w.]+)","chinese":"\"是的，允许 \",$1,\" 用于 \",$2","regex":true,"deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow \",([\\w\\[\\].]+),\" and \",([\\w\\[\\].]+),\" for\",\" \",([\\w.]+)","chinese":"\"是的，允许 \",$1,\" 和 \",$2,\" 用于 \",$3","regex":true,"deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow \",([\\w\\[\\].]+),\" and \",([\\w\\[\\].-]+),\" \",\"more for \",([\\w.]+)","chinese":"\"是的，允许 \",$1,\" 和另外 \",$2,\" 个，用于 \",$3","regex":true,"deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow access to \",([\\w\\[\\].]+),\" for \",([\\w.]+)","chinese":"\"是的，允许访问 \",$1,\" 用于 \",$2","regex":true,"deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
        // ⚠ 未命中 Claude Code 2.1.334，标记于 2026-12-03，2027-01-02 到期后移除
        // 保留期内旧版本客户端仍可命中本条
        {"original":"\"Yes, allow access to \",([\\w\\[\\].]+),\" directories for\",\" \",([\\w.]+)","chinese":"\"是的，允许访问 \",$1,\" 个目录，用于 \",$2","regex":true,"deprecatedSince":"2026-12-03","expiresAt":"2027-01-02","missedIn":"2.1.334"},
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

        // ================= 待翻译草稿（1117 条，chinese 为空不生效） =================
        // 待翻译 · prop:label
        {"original":"\"Tab\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"URL\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Bad\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:showNotification
        {"original":"\"info\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:showNotification
        {"original":"\"View\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:children
        {"original":"\"Copy\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Link\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Note\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"HTTP\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"User\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"bash\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Tool\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Name\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Fine\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Good\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Mode\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Stop\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"/btw\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"/bug\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"Agent\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:aria-label
        {"original":"\"Table\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Local\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Shell\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Close\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"/fork\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Output\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Report\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Reason\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Prompt\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Remove\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Copied\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Address\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Command\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"[Image]\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Warning\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Advisor\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"warning\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Compact\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Project\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Default\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Restore\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Save to\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Show it\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Diagram\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"/skills\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"/plugin\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"/chrome\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"MCP tool\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Add hook\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Sessions\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Exit code\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Open diff\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Agent map\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Canceled.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Show logs\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Clearing…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Uninstall\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"/feedback\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Cancelled.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"PowerShell\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"MCP server\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Copy error\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Auto-dream\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"No sandbox\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Stop (Esc)\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Rewind to…\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"/workflows\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Browser tab\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Needed auth\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"Bash(git *)\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:label
        {"original":"\"Description\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Show source\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Error output\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Copy message\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Plugin panes\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Save to file\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Restore code\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Refresh list\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Turn both on\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Show diagram\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Add to group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Mark as read\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Rename group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Delete group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Image blocked\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Plugin button\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Copy response\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Side question\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"HTTP (remote)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Enable plugin\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"Turn both off\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Selected text\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"/design-login\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Switch branch\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Open in editor\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Remote Control\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Disable for me\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Jump to bottom\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:showNotification
        {"original":"\"Restart Claude\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:aria-label
        {"original":"\"Command output\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Resume session\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Mark as unread\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Command message\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:showNotification
        {"original":"\"another session\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:children
        {"original":"\"Open transcript\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Unattended runs\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Sandboxed setup\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"/remote-control\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Archive session\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Copy session ID\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Command contents\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Model (optional)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Claude in Chrome\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Permission rules\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"Sandbox commands\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Learn Claude Code\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Claude is working\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Copy to clipboard\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Account and usage\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"Switch to session\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Remove from group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Unarchive session\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Claude is thinking\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Open settings file\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Turn on and update\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Where this is saved\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Run auto mode setup\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Switch to auto mode\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Switch to plan mode\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"Runs a shell command\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"SSE (remote, legacy)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Restore conversation\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Build a custom style\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"Disable for everyone\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"No questions provided\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:description
        {"original":"\"List available skills\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Local command (stdio)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:placeholder
        {"original":"\"Add a note (optional)\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:label
        {"original":"\"Auto mode is too slow\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Switch to manual mode\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:text
        {"original":"\"This is the new look.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:label
        {"original":"\"Refresh and try again\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Add marketplace again\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Run command and update\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Uninstall for everyone\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Open diagram in editor\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"View running workflows\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"New group from session\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"Open MCP server details\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Run command and install\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:message
        {"original":"\"It may have saved data.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:label
        {"original":"\"Uninstall and keep data\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Remove this marketplace?\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Troubleshooting resources\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:message
        {"original":"\"The list was out of date.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:label
        {"original":"\"Uninstall and delete data\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Older steps are not shown\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Let Claude work on its own\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Check in on bigger changes\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Auto mode blocks safe work\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"This plugin is turned off.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Prompt Claude to write code\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Choose how much Claude asks\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Answer first, then compact.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Connects to a server by URL\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"The session will be forked.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:text
        {"original":"\"Claude Code has a new look.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:description
        {"original":"\"Open the “New Look” setting\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Continue a previous session\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Sign in to your organization\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:message
        {"original":"\"It's in your Installed list.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:children
        {"original":"\"No messages to rewind to yet\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Jump to bottom: new messages\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Older messages are not shown\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:description
        {"original":"\"Press Enter to open the diff.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"Give Claude rules to remember\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Posts the hook input to a URL\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Input (JSON object, optional)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Timeout in seconds (optional)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Restore code and conversation\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Switch to bypass permissions?\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Runs a command on your machine\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Private to you in this project\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"This plugin wasn't uninstalled.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"Start new session in this group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"The path has unusual characters.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Highlight code and ask for edits\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Commands run outside the sandbox\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"Add browser tabs to your message\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"This plugin is still on for you.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Use Plan mode for complex changes\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Asks a model to evaluate a prompt\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Runs an agent to verify something\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Sandbox commands, with auto-allow\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"This plugin is already installed.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Turn on plan mode or view the plan\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"Fix refunds that can pay out twice\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Older remote protocol; prefer HTTP\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"You already have this marketplace.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:text
        {"original":"\"The command has unusual characters.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:description
        {"original":"\"The conversation will be unchanged.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:children
        {"original":"\"No built-in plugins in this session\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:description
        {"original":"\"Startup settings (--settings option)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Shared via .mcp.json in this project\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"This marketplace is no longer added.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:placeholder
        {"original":"\"Lead every explanation with a diagram\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:label
        {"original":"\"Switch to auto mode and run its setup\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Set up auto mode for your environment\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"This link's marketplace wasn't added.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Continue this session in a copy of it\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Toggle fast mode for faster responses\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:children
        {"original":"\"The plugin’s content will appear here.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Waiting for settings from Claude Code…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"This plugin can't be uninstalled here.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Older messages and steps are not shown\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:description
        {"original":"\"Calls a tool on a configured MCP server\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Status message while running (optional)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"User settings (~/.claude/settings.json)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:text
        {"original":"\"Type /mcp to add and manage MCP servers.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:description
        {"original":"\"Project settings (.claude/settings.json)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"The mode shows when Claude Code is ready\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"This plugin is no longer installed here.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"This plugin's options couldn't be loaded.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Export this session to a file or clipboard\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Only when the tool call matches (optional)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:label
        {"original":"\"Sandbox commands, with regular permissions\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"Send feedback to Anthropic or report a bug\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:placeholder
        {"original":"\"Describe something to build, change, or fix\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:description
        {"original":"\"Managed settings (set by your organization)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Local settings (.claude/settings.local.json)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:showNotification
        {"original":"\"Couldn’t fork the session: Unknown session id\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:title
        {"original":"\"This plugin is turned on for your whole team.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"View and manage this session's background work\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:children
        {"original":"\"Disabled: this hook will not run this session.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:text
        {"original":"\"Opened in the editor. Choose where to save it.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:title
        {"original":"\"This plugin needs a plugin that is turned off.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"This plugin needs plugins that are turned off.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"You already have a marketplace with this name.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Open a new session in a new tab or the sidebar\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Shared via .claude/settings.json in this project\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"Auto mode can learn your environment: set it up?\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"This plugin needs a plugin that isn't installed.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"This plugin needs plugins that aren't installed.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"View and control this session from claude.ai/code\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Arguments (JSON array, optional; no shell when set)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:message
        {"original":"\"User reverted all proposed changes in the diff view\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:title
        {"original":"\"Remote Control is off, so this session can’t be sent\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Ask a quick side question without interrupting Claude\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Environment variables allowed in headers (one per line)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"The session will be forked. The code will be unchanged.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"This plugin was uninstalled, but it's still on for you.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:description
        {"original":"\"Available in all your projects (~/.claude/settings.json)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:showNotification
        {"original":"\"Your /loop ended. To start it again, send the same /loop.\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:description
        {"original":"\"Works through your task, and asks when something’s unclear\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:message
        {"original":"\"Your organization manages it. Ask your admin to remove it.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:description
        {"original":"\"Private to you in this project (.claude/settings.local.json)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"bash where available, PowerShell on Windows without Git Bash\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Show version, account, model, MCP servers, and setup warnings\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Keep going when this prompt blocks, instead of ending the turn\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"The default. Works through your task and shows you what changed\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Copy the last response to clipboard (/copy 2 for the one before)\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:label
        {"original":"\"Always start in bypass permissions when your settings ask for it\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:showNotification
        {"original":"\"Diffs didn’t load. Click one to try again, or reload the window.\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:description
        {"original":"\"Asks Claude to share its plan and wait on multi-file or risky work\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Commands run inside the sandbox; the usual permission prompts apply\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:title
        {"original":"\"Your Claude Code settings already list a marketplace with this name.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:message
        {"original":"\"It's installed for another project. Open that project to uninstall it.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"It's built in or loaded from a folder, so there is nothing to uninstall.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:title
        {"original":"\"Started on a computer with Remote Control. Its history may not open here.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:message
        {"original":"\"Refreshing the marketplace downloads its latest list, then the install continues.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"Refreshing the marketplace downloads its latest list, then the install runs again.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:description
        {"original":"\"Only if your administrators manage Claude Code in Anthropic's Enterprise Admin Console.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:children
        {"original":"\"Your organization's managed settings could not be read, so hooks cannot be edited here.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:description
        {"original":"\"Sandboxed commands run without a permission prompt; your ask and deny rules still apply\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:text
        {"original":"\"Tired of repeating yourself? Tell Claude to remember what you’ve told it using CLAUDE.md.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:label
        {"original":"\"Headers (Header-Name: value, one per line; stored values are kept unless you retype them)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Remote Control is active · Click to open claude.ai/code · Run /remote-control to turn off\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:text
        {"original":"`Claude hasn't seen it. The \"crossSessionInbound\" setting controls which messages are held.`","chinese":"","context":"prop:text"},
        // 待翻译 · prop:placeholder
        {"original":"\"When explaining code, architecture, or data flow, start with a diagram, then explain in prose.\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:message
        {"original":"\"Another installation or your team's settings turn it on, and turning it off just for you didn't work.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"It's turned on in .claude/settings.json, which your team shares, so uninstalling your copy would leave it on.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:description
        {"original":"\"In Auto mode, Claude runs lower-risk actions without asking. Open the mode menu in the message box to compare modes.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:message
        {"original":"\"We've updated our Consumer Terms and Privacy Policy. You must run claude in the terminal to review the updated terms.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:text
        {"original":"`Your organization set \"crossSessionInbound\" to \"hold\", so Claude hasn't seen it. Ask your admin to change that setting.`","chinese":"","context":"prop:text"},
        // 待翻译 · prop:message
        {"original":"\"Turn it on to update it. Your organization's settings can also block the command it needs, and then it still won't update.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:text
        {"original":"\"“New Look” is on in Settings. A reload shows it, but interrupts Claude, stops background tasks, and clears unsent messages in this window.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:description
        {"original":"\"Claude knows which file you're viewing in VS Code, and can see what's selected. Highlight code in the editor, then prompt Claude to edit it.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:message
        {"original":"\"We've updated our Consumer Terms and Privacy Policy. To continue, accept them on claude.ai, signed in with the account you use for Claude Code.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"It's turned on in .claude/settings.json, which your team shares, so uninstalling it removes it for everyone on your team who uses this project.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:description
        {"original":"\"Open the mode menu and choose Plan. Shift+Tab in the message box switches modes too. Claude then writes a detailed plan before it edits any code.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:message
        {"original":"\"That entry gives it a different source, so the link's marketplace wasn't added and the plugin wasn't installed. If you can edit that entry, change it, then open the link again.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:text
        {"original":"`Your user settings, this project's settings, or --settings has an unrecognized \"crossSessionInbound\" value, so Claude hasn't seen it.\nSet that value to \"accept\", \"hold\", or \"refuse\".`","chinese":"","context":"prop:text"},
        // 待翻译 · prop:message
        {"original":"\"Yours was added from the same address with a sign-in or other settings the link doesn't include, so the link's marketplace wasn't added. Install the plugin from the Plugins tab instead.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:description
        {"original":"\"Create a CLAUDE.md file and add permanent instructions for Claude. Every time you prompt Claude, it'll receive these instructions. Include rules for how to interact, coding norms, and details about your project.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:message
        {"original":"\"The link's marketplace comes from a different source, so it wasn't added and the plugin wasn't installed. If you trust the link's source below more than yours, remove yours on the Marketplaces tab, then open the link again.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"Your Claude Process Wrapper setting starts a version of Claude Code that is too old to add a marketplace from a link, so nothing changed and the plugin wasn't installed. Update the Claude Code it starts, then open the link again.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"Nothing changed and the plugin wasn't installed. Files for a marketplace with this name are most likely already in the folder shown below. Remove that marketplace on the Marketplaces tab, or delete the folder if it isn't listed, then open the link again.\"","chinese":"","context":"prop:message"},
        // 待翻译 · neutral
        {"original":"\"Saving…\"","chinese":"","context":"neutral"},
        // 待翻译 · neutral
        {"original":"\"Other text\"","chinese":"","context":"neutral"},
        // 待翻译 · neutral
        {"original":"\"Cloud gateway\"","chinese":"","context":"neutral"},
        // 待翻译 · neutral
        {"original":"\"Trying again…\"","chinese":"","context":"neutral"},
        // 待翻译 · neutral
        {"original":"\"Dismiss warning\"","chinese":"","context":"neutral"},
        // 待翻译 · neutral
        {"original":"\"After the notification\"","chinese":"","context":"neutral"},
        // 待翻译 · neutral
        {"original":"\"You edited this in the diff tab. Choosing Yes applies the version shown there.\"","chinese":"","context":"neutral"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(4) · prop:children · 命中 3
        {"original":"\"Yes, allow \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":3,"risk":"high","riskReason":"多占位符(4)"},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:title · 命中 2
        {"original":"`Open ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:title","hits":2,"risk":"high","riskReason":"复数三元"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:title · 命中 2
        {"original":"`This plugin isn't in your copy of \"([^,\"'`]{1,60}?)\"\\.`","chinese":"","regex":true,"flags":"g","context":"prop:title","hits":2,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:title · 命中 1
        {"original":"`Image blocked: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:title","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(3) · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" more \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(3)"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Links outside, to \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Allow \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" blank lines\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"medium","riskReason":"句中占位符"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:aria-label · 命中 1
        {"original":"`Show ([\\w$][\\w$\\[\\].]*)([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:aria-label","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元"},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:title · 命中 1
        {"original":"`U\\+([^,\"'`]{1,60}?) isn’t the character it looks like\\.`","chinese":"","regex":true,"flags":"g","context":"prop:title","hits":1,"risk":"medium","riskReason":"句中占位符"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"\"Inserts a \",([^,\\]\\[]+),\" cell\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Deletes cell \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Replaces cell \",([^,\\]\\[]+),\" with a \",([^,\\]\\[]+),\" cell\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" cell \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" Held for your review\\. Run /settings-review in a terminal session to apply it\\.\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Unsupported content type: \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险高·需人工 · 复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Waiting for your permission\",([^,\\]\\[]+),\"\\. Answer it in the session's permission card\\.\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"复数三元+静态段含介词/连词"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:aria-label · 命中 1
        {"original":"`Collapse ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:aria-label","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险高·需人工 · 复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" \",\"could not be parsed, so hooks defined there are not shown and will not run\\.\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"复数三元+静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Safe mode: hooks from settings files are suspended and will not run this session\",([^,\\]\\[]+),\"; session hooks created by /goal, agents, and skills still run\\. Settings edits save but don't load until safe mode is off\\.\",\" \",([^,\\]\\[]+),\" to re-enable\\.\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(2)+复数三元+静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Bare mode: hooks from settings files, plugins, and managed policies are disabled and will not run this session; session hooks created by /goal, agents, and skills still run\\. \",([^,\\]\\[]+),\" to re-enable\\.\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:text · 命中 1
        {"original":"`Couldn’t save the file: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:text","hits":1,"risk":"high","riskReason":"复数三元"},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" directories\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"medium","riskReason":"句中占位符"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\" and access to \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\", and access to \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(4)+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Yes, allow access to \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(4)+静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(3)+复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+),\" to switch\"","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"high","riskReason":"多占位符(3)+复数三元+静态段含介词/连词"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:label · 命中 1
        {"original":"`Stay in ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:label · 命中 1
        {"original":"`Use bypass permissions ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Remote Control error: \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","context":"prop:children","hits":1,"risk":"low","riskReason":"尾部占位符,线性替换"},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:label · 命中 1
        {"original":"`Install \"([^,\"'`]{1,60}?)\"…`","chinese":"","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"medium","riskReason":"句中占位符"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:label · 命中 1
        {"original":"`Turn all ([^,\"'`]{1,60}?) on`","chinese":"","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"high","riskReason":"静态段含介词/连词"},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:label · 命中 1
        {"original":"`Turn all ([^,\"'`]{1,60}?) off`","chinese":"","regex":true,"flags":"g","context":"prop:label","hits":1,"risk":"medium","riskReason":"句中占位符"},
        // 待翻译 · prop:children
        {"original":"\"If\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"⌘D\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"IN\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"OUT\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Now\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"npx\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"for \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Show\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Hide\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"You:\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Back\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Docs\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Skip\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Ctrl\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"Bash\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:label
        {"original":"\"Type\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Deny\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Save\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Edit\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"None\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Why?\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"edit\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"view\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Image\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"start\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Shift\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Event\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Flags\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Scope\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"focus\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"older\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Quote\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Up to \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" agent\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"(none)\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"failed\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Tokens\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Option\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Source\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Plugin\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Submit\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Reload\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Delete\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"rating\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"thanks\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Ctrl+D\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Switch\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Queued\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Running\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Empties\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Message\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Show me\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Dismiss\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:hint
        {"original":"\"/memory\"","chinese":"","context":"prop:hint"},
        // 待翻译 · prop:children
        {"original":"\"Not now\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Matcher\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Timeout\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Deliver\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Browser\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Enabled\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Setting\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Exclude\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Sign-in\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Session\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"unfocus\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"thinking\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"[Image: \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Reason: \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Replaces\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Feedback\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Explored\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Category\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Collapse\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Turn off\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Add rule\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Save for\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Commands\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Closing…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Messages\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-description
        {"original":"\"Selected\"","chinese":"","context":"prop:aria-description"},
        // 待翻译 · prop:children
        {"original":"\"Diff View\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Copy link\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Copy Link\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Edit hook\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Save hook\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Transport\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Enabling…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"read-only\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Browser: \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Extension\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Overrides\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Checking…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"need input\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Stop agent\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Categories\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Add server\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Disabling…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Hide tools\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"to go back\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" · current\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Authorized\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Searching…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Disconnect\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"View usage\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Not loaded\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Group name\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"git output\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"End of text\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Signing in…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Sign-in URL\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Open folder\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Save report\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Copy failed\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"destructive\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Remove rule\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Suggestions\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"browser tab\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Esc to stop\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"(unchanged)\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"at the start\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Plugin field\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Close banner\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Back to list\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Message text\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Hide tools ▴\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Not detected\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Bad response\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Dependencies\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Restrictions\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Send request\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Review trust\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Clear search\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:aria-label
        {"original":"\"Session name\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"View details\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\", full answer\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"Continue here\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Plugin choice\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"No output yet\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Custom agents\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Send feedback\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Dismiss error\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:placeholder
        {"original":"\"example-tools\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"Reconnecting…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" · switching…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Good response\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Message input\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"End of command\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Remove comment\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"← Back to list\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Status message\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Add MCP server\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Not authorized\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Estimated cost\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Usage by model\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Get more usage\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Reload plugins\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"VSCode Problems\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"A settings file\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"Filter servers…\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"to stop editing\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"What to restore\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"has not changed\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Permission rule\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Show in session\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Loading skills…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Loading status…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Search sessions\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Session manager\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"VS Code problems\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Drawing diagram…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Filter by status\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Remove attachment\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:placeholder
        {"original":"\"Type your answer…\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"All lines in view\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Finish onboarding\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Excluded commands\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Configure options\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Open on claude.ai\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Authorization code\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Send side question\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Enabled by default\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\", or add one below\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Total code changes\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Save configuration\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Close preview (Esc)\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Continue in browser\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Try something like:\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"Ask a side question\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"No hooks configured\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" Configure them in \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No matching servers\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Rewind code to here\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Learn how we use it\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No matching plugins\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Claude Code session\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Uncommitted changes\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Something went wrong\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Different repository\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Why Claude Code asks\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Esc to send comments\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Paste the code here:\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Total duration (API)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Bookmarked responses\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Prefer the terminal? \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"open the sign-in page\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Total duration (wall)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"No cloud sessions yet\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Sign in to Claude Code\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Claude.ai subscription\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Loading context usage…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Turn on Remote Control\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Learn more about hooks\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Preparing the session…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Fork session from here\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Details of the request\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:placeholder
        {"original":"\"Enter permission rule…\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:aria-label
        {"original":"\"Select an output style\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Loading output styles…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Branch switch failed: \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Expand session manager\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Expand account & usage\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Learn your next skill →\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Compacting conversation\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Turn it on in Settings.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Open user settings file\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Response can't be shown\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Branch switch skipped: \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Couldn't show this part.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Output is not available.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" directly or ask Claude.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Reload and keep my edits\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Install Chrome extension\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Couldn’t load usage data\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Microphone access is off\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:placeholder
        {"original":"\"Search built-in plugins…\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"Checking working folder…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Collapse session manager\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"Collapse account & usage\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"No MCP servers configured\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Loading permission rules…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Can't be uninstalled here\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Teleported from the cloud\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No preview for this option\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Turning on Remote Control…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Reopen authentication page\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Original working directory\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Allow unsandboxed fallback\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"For example npm run test:*\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:aria-label
        {"original":"\"Command pattern to exclude\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"No output styles available\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"What you can do about this\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"How do you want to sign in?\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" and all edits this session\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:hint
        {"original":"\"Press Enter to compact now.\"","chinese":"","context":"prop:hint"},
        // 待翻译 · prop:children
        {"original":"\"Start one at claude.ai/code\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Fork session and rewind code\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\", and all edits this session\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This edit can join two lines.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"To add or modify hooks, edit \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Reload the window to continue.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Anthropic Console (no API key)\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Learn how we use your feedback\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No permission rules are saved.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:hint
        {"original":"\"Click to see usage or compact.\"","chinese":"","context":"prop:hint"},
        // 待翻译 · prop:children
        {"original":"\"Trust marketplace and continue\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No longer shown in the session\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Example of what Claude suggests\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Looking for connected browsers…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Yes, set auto mode as my default\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Prefer the Terminal experience? \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Replaces every match in the file.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Then paste the code it shows you:\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" Couldn't turn it off. Try again.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Learn more about Claude in Chrome\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Click a bookmark to show it here.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:text
        {"original":"\"The change has unusual characters.\"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:children
        {"original":"\"Cloud sessions could not be loaded\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"The address has unusual characters.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"The new text has CRLF line endings.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" (managed policy hooks still apply)\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Sign in with your claude.ai account\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"sign in on a page that shows a code\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Update plugin to the latest version\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\" Turn the sandbox on to change this.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:hint
        {"original":"\"Press Enter to see usage or compact.\"","chinese":"","context":"prop:hint"},
        // 待翻译 · prop:title
        {"original":"\"This plugin's options weren't saved.\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Couldn't send your answer. Try again.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Completing authentication in browser…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" The details below may be out of date.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No memories saved for this project yet\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Claude’s request, before it was changed\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Choose your organization in the browser\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This agent’s transcript isn’t available.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Sign-in needed. Authenticate to connect.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Waiting for the sign-in in your browser…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" Set by a higher-priority configuration.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Matcher (leave empty to match everything)\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:message
        {"original":"\"This session couldn't reload its plugins.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:children
        {"original":"\"Agents and tasks show here while they run.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"What you typed or pasted here was dropped.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"Command pattern, for example npm run test:*\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:children
        {"original":"\"Approximate · sessions on this machine only\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Lines can join if this edit starts mid-line.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Pay for API usage without creating an API key\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Conversation was compacted to free up context.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Waiting for your answer in the editor's dialog…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Saved memories are kept while auto-memory is off.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Signing in again replaces the stored authorization.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This diagram couldn’t be drawn. Showing its source.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Scroll to the end of the message before approving it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"A new forked session will be created after rewinding.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Plan limits aren’t available for this sign-in method.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"No attribution data yet · accumulates as you use Claude\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"'Once installed, choose \"Reconnect extension\" to connect.'","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Commands matching these patterns run outside the sandbox.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Show sessions that need input, are working, or are unread\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"This list leaves out allow rules that are off in auto mode.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"The task could not be stopped. It may have finished already.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"The agent could not be stopped. It may have finished already.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\"Use your Claude subscription (Individual, Team, or Enterprise)\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"The allowed domains are set by a higher-priority configuration.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Enterprise managed settings allow only managed permission rules.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Always deliver in every session on this computer, from any sender…\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This file is not plain text, so it can only be edited in the editor.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Bookmark a response with the bookmark button under it to keep it here.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Rules you add or remove here are written to the settings file you choose.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Select a message to restore the code and/or conversation from that point.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Rules you add or remove here are written to the settings file you choose. \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This response can’t be shown because its session history can’t be found or read.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Pay for API usage. Creates an API key in your organization’s Claude Code workspace.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:message
        {"original":"\"The plugin's options changed while this form was open. Go back and open them again.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:children
        {"original":"\"Some of this agent's newer messages could not be read again, so a few may be missing.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"If the browser didn't open, or shows a connection error for localhost, visit this URL:\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" To try again, choose Continue, then click Switch on the “Branch switch skipped” line.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"The agent's earlier messages could not be read; showing what has arrived in this window.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This memory contains hidden characters. They are spelled out above and kept in the file.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Every command Claude runs must run in the sandbox, unless its pattern is excluded below.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Another prompt is waiting under this one. Switching mode can answer it without showing it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"If the redirect page shows a connection error, paste the URL from your browser's address bar:\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This session runs on another machine, so its permission rules can be viewed here but not changed.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"It was held because this session or the sender bypasses permission prompts and the other does not.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Click a hook to view, edit, or remove it. Managed, plugin, session, and built-in hooks are read-only.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Setup teaches auto mode about your repos, tools, and services. It takes about a minute, in a terminal.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This hook contains hidden characters. They are invisible in these fields; the list shows them as codes.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This command has hidden characters, so it can’t be edited here. To change it, tell Claude what to do instead.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Complete the sign-in in the browser window that opened. You have five minutes; closing this dialog cancels it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"It was held because this session bypasses permission prompts, and the sender did not state its permission mode.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"In bypass permissions mode, Claude Code will not ask for your approval before running potentially dangerous commands.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"This response can’t be shown because your plugins check each response in the session, and this one is no longer there.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"The rule is deleted from its settings file and stops applying to this session once Claude Code has re-read its settings.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"When a command fails because of a sandbox restriction, Claude may retry it outside the sandbox, with the usual permission prompts.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Enterprise managed settings allow only managed permission rules. Rules from other settings files are shown below but are not in effect.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Only hooks from managed settings can run. Hooks from user, project, local, and flag settings are blocked, and managed hooks are not shown here.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Always deliver is paused because this session now runs commands without asking. When it asks before acting again, messages will be delivered without review.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Complete the sign-in in the browser window that opened; it ends on a page that shows a code to paste below. You have five minutes; closing this dialog cancels it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Your organization restricts hooks to managed and plugin sources. Hooks from user, project, local, and flag settings will not run, and managed hooks are not shown here.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Site-level permissions are inherited from the Chrome extension. Manage permissions in the Chrome extension settings to control which sites Claude can browse, click, and type on.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:showNotification
        {"original":"\"The plan was not approved because auto mode is not available right now, and it is the only mode that can carry out a plan in this window. You can try again later, or keep planning.\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:children
        {"original":"\"When on, Claude in Chrome connects in the sessions open in this window and in every new session, here and outside this editor. When off, it connects here only when you use @browser.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Saved to .mcp.json and shared with everyone who opens this project. In IDE sessions, project servers connect without a separate approval step. If no folder is open, this writes to your home directory.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Authorize design-system access with your claude.ai account. This is separate from this session's sign-in and changes nothing else. The authorization is stored on this machine and used by every session on it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Claude in Chrome works with the Chrome extension to let you control your browser directly from Claude Code. Navigate websites, fill forms, capture screenshots, record GIFs, and debug with console logs and network requests.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Nothing is sent. Your feedback, environment info, and the current session transcript are saved on this computer as one file, with known API keys and tokens removed. Send that file to your Anthropic account representative or attach it to your support request.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Plugins can run code on your computer, with access to your files and shell. Make sure you trust a plugin before installing, updating, or using it. Anthropic does not control what MCP servers, files, or other software are included in plugins and cannot verify that they will work as intended or that they won't change.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"You need this sign-in only if your administrators manage Claude Code in Anthropic’s Enterprise Admin Console. It can apply your organization’s Claude Code settings on this computer, and it isn’t a claude.ai sign-in. If your organization has set up a cloud provider connection, Claude Code may send requests through that connection instead of your own.\"","chinese":"","context":"prop:children"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 5
        {"original":"\"From \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":5},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 5
        {"original":"\"Show more\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":5},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 4
        {"original":"([^,\\]\\[]+),\"New group\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":4},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 3
        {"original":"\"Show less\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":3},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 3
        {"original":"([^,\\]\\[]+),\" to close\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":3},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 3
        {"original":"([^,\\]\\[]+),\" more\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":3},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 3
        {"original":"\"Plugins\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":3},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:children · 命中 2
        {"original":"\"Compacted\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 2
        {"original":"([^,\\]\\[]+),([^,\\]\\[]+),\" to navigate\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 2
        {"original":"([^,\\]\\[]+),\" to select\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 2
        {"original":"\"Tap or hold to record\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 2
        {"original":"\"Tap or hold to record\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 2
        {"original":"\"from \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 2
        {"original":"\"Built-in\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:aria-label · 命中 1
        {"original":"`Show ([^,\"'`]{1,60}?) ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:aria-label","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Comments\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:aria-label · 命中 1
        {"original":"`Remove comment ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:aria-label","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"from \",([^,\\]\\[]+),\"\\?\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2) · prop:children · 命中 1
        {"original":"`([^,\"'`]{1,60}?) more ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" Claude’s version\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Long lines are cut here\\. \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"after \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Open artifact\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Bedrock, Foundry, or Vertex\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"\"You've \",([^,\\]\\[]+),\"!\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Learn your next skill\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(3)+复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Report from \",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)+复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" plugin\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Showing the end of \",([^,\\]\\[]+),\" of output\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Output\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2) · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" earlier \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:aria-label · 命中 1
        {"original":"`Started by ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-label","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Spawned by \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Prompt\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:children · 命中 1
        {"original":"\"Couldn’t load context usage:\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(3) · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" /\",\" \",([^,\\]\\[]+),\" tokens \\(\",([^,\\]\\[]+),\"%\\)\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"\"Details · \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"`below ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"\"Found \",([^,\\]\\[]+),\" new problem\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"No, keep \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Review PR #\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" of 2\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Submitting this report will send the entire current conversation to Anthropic for future improvements to our products and models\\.\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"All hooks are currently disabled by a managed settings file\\. You have\",\" \",([^,\\]\\[]+),\" configured that will not run\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\" \",\"Hooks from managed settings still run —\",\" \",([^,\\]\\[]+),\"\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(3)+复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Hooks run your commands, prompts, or HTTP calls in response to Claude Code events like tool calls and prompt submission\\.\",([^,\\]\\[]+),([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(3)+复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" configured\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Couldn’t load hooks from this session\\.\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Held message from another session\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"From \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"`Always deliver in this session, from ([^,\"'`]{1,60}?)…`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"'To deliver messages from any sender without review by default, set \"crossSessionInbound\" to \"accept\"\\. Claude may then act on messages before you have read them\\.',\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"`Always deliver is on for this session, for messages from ([^,\"'`]{1,60}?)\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" unused \\(\",([^,\\]\\[]+),\"\\)\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Couldn’t load servers:\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Couldn’t load servers: \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"\"View tools \\(\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"`The whole session as plain text, ([^,\"'`]{1,60}?) characters\\.`","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Save to file offers the name\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Couldn’t disconnect browser: \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Claude in Chrome in this session:\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Manage permissions\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Reconnect extension\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Thanks for your feedback\",\" · \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Couldn’t load permission rules from this session:\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Rules and workspace directories come from the running session, including approvals made for this session only and rules set when the session started\\.\",\" \",([^,\\]\\[]+),\"Workspace directories are listed here for reference\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Settings file failed to load:\",\" \",([^,\\]\\[]+),\" —\",\" \",([^,\\]\\[]+),\"\\. Its settings, including permission rules, are not in effect\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"\"Workspace \\(\",([^,\\]\\[]+),\"\\)\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"\"Remove \",([^,\\]\\[]+),\" rule\\?\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Couldn’t remove the rule: \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Couldn’t add the rule: \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"\"Resets \",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\" in \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:children · 命中 1
        {"original":"\"Last \",([^,\\]\\[]+),\" · shares overlap\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Nothing over \",([^,\\]\\[]+),\"% in this period\\. Try the other period\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"\"… \",([^,\\]\\[]+),\" more\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Couldn’t search all files\\. Press Esc to close, then send\\.\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Effort\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:aria-label · 命中 1
        {"original":"`([^,\"'`]{1,60}?)% context used, click to compact`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-label","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:aria-label · 命中 1
        {"original":"`([^,\"'`]{1,60}?)% context used, see usage or compact`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-label","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:text · 命中 1
        {"original":"`([^,\"'`]{1,60}?)% of context remaining until auto-compact\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:text","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" to stop\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Switched to \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:aria-description · 命中 1
        {"original":"`([^,\"'`]{1,60}?)\\. Shift\\+Tab goes to the request\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:aria-description","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" to\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"`Microphone access is off\\. Turn it on in ([^,\"'`]{1,60}?)\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"All \",([^,\\]\\[]+),\" built-in \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\" installs\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"Marketplaces\",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Switch to \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Edit prompt and retry with \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元 · prop:children · 命中 1
        {"original":"\"Couldn’t load status:\",\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2) · prop:children · 命中 1
        {"original":"\"Exit code \",([^,\\]\\[]+),\" \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Local\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Cloud\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2) · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"Active · \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"Switching to \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:children · 命中 1
        {"original":"\"git checkout \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:children","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:children · 命中 1
        {"original":"\"and \",([^,\\]\\[]+),\" more\"","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"New session\"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · prop:children
        {"original":"\"day\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:placeholder
        {"original":"\"Diagrams first\"","chinese":"","context":"prop:placeholder"},
        // 待翻译 · prop:label
        {"original":"\"Review each step\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:description
        {"original":"\"Asks Claude to stop after each step and show you the change\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:message
        {"original":"\"is\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"on\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"are\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"off\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:children
        {"original":"\"More\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:message
        {"original":"\"them\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"need\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:heading
        {"original":"\"Tabs\"","chinese":"","context":"prop:heading"},
        // 待翻译 · prop:title
        {"original":"\"Fable\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:aria-label
        {"original":"\"below\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"above\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\"Ended\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\" for \"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:message
        {"original":"\"needs\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:message
        {"original":"\"it is\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:text
        {"original":"\"npm: \"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:message
        {"original":"\"wasn't\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:aria-label
        {"original":"\"Claude\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:title
        {"original":"\"Expand\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"unknown\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:children
        {"original":"\"Thought\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Stopped\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:message
        {"original":"\"weren't\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:label
        {"original":"\"Document\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"ctrl esc\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:message
        {"original":"\"they are\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:text
        {"original":"\"GitHub: \"","chinese":"","context":"prop:text"},
        // 待翻译 · prop:message
        {"original":"\"SendMessage\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:children
        {"original":"\"the main agent\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\" of the old text\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:children
        {"original":"\", for every match\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:tooltip
        {"original":"\"A background task is\"","chinese":"","context":"prop:tooltip"},
        // 待翻译 · prop:tooltip
        {"original":"\"Background tasks are\"","chinese":"","context":"prop:tooltip"},
        // 待翻译 · prop:children
        {"original":"\" (requires extension)\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"~/.claude/CLAUDE.md (new)\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:title
        {"original":"\", or press Shift+Tab to switch\"","chinese":"","context":"prop:title"},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 2
        {"original":"`([^,\"'`]{1,60}?) failed`","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":2},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:title · 命中 1
        {"original":"`([^,\"'`]{1,60}?) now runs on usage credits`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:title","hits":1},
        // 待翻译 · 语序风险高·需人工 · 复数三元+静态段含介词/连词 · prop:children · 命中 1
        {"original":"` for answer ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"复数三元+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · prop:component
        {"original":"\"⌘ Esc\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:value
        {"original":"\"API key\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:children
        {"original":"\"Fix this\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:children
        {"original":"\"Fix both\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:component
        {"original":"\"Ctrl+Esc\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Send now\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Copy code\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:lead
        {"original":"\"Edited by\"","chinese":"","context":"prop:lead"},
        // 待翻译 · prop:word
        {"original":"\"Stopping…\"","chinese":"","context":"prop:word"},
        // 待翻译 · prop:busyLabel
        {"original":"\"Deleting…\"","chinese":"","context":"prop:busyLabel"},
        // 待翻译 · prop:value
        {"original":"\"Claude AI\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:component
        {"original":"\"Updating…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:uncounted
        {"original":"\"Empty file\"","chinese":"","context":"prop:uncounted"},
        // 待翻译 · prop:uncounted
        {"original":"\"Empty cell\"","chinese":"","context":"prop:uncounted"},
        // 待翻译 · prop:component
        {"original":"\"Hook saved\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:value
        {"original":"\"Auth token\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:component
        {"original":"\"That paste\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"Disk full: \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:displayName
        {"original":"\"More models\"","chinese":"","context":"prop:displayName"},
        // 待翻译 · prop:value
        {"original":"\"Third party\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:value
        {"original":"\"Third Party\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:closeTooltip
        {"original":"\"Hide banner\"","chinese":"","context":"prop:closeTooltip"},
        // 待翻译 · prop:component
        {"original":"\"Your prompt\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Turning on…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Installing…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:word
        {"original":"\"Tests failed\"","chinese":"","context":"prop:word"},
        // 待翻译 · prop:component
        {"original":"\"This session\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Hook removed\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Memory saved\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Send message\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Turning off…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Send all now\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:run
        {"original":"\"Notebook cell\"","chinese":"","context":"prop:run"},
        // 待翻译 · prop:value
        {"original":"\"Not signed in\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:value
        {"original":"\"Not specified\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:component
        {"original":"\"Uninstalling…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Confirm remove\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Memory deleted\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:confirmLabel
        {"original":"\"Confirm delete\"","chinese":"","context":"prop:confirmLabel"},
        // 待翻译 · prop:value
        {"original":"\"Amazon Bedrock\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:component
        {"original":"\"Ctrl/Cmd+Enter\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:closeTooltip
        {"original":"\"Dismiss notice\"","chinese":"","context":"prop:closeTooltip"},
        // 待翻译 · prop:shortLabel
        {"original":"\"Switched model\"","chinese":"","context":"prop:shortLabel"},
        // 待翻译 · prop:onClick
        {"original":"\"Proposed change\"","chinese":"","context":"prop:onClick"},
        // 待翻译 · prop:ariaLabel
        {"original":"\"Hide onboarding\"","chinese":"","context":"prop:ariaLabel"},
        // 待翻译 · prop:component
        {"original":"\"Terminal opened\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Remove bookmark\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"Command killed: \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:words
        {"original":"\"Show all options\"","chinese":"","context":"prop:words"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t sign in\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"What went wrong?\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"URL is required.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:value
        {"original":"\"Google Vertex AI\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:component
        {"original":"\"Sending request…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:children
        {"original":"\"Empties the file.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:component
        {"original":"\"./CLAUDE.md (new)\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Rule is required.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:value
        {"original":"\"Microsoft Foundry\"","chinese":"","context":"prop:value"},
        // 待翻译 · prop:component
        {"original":"\"Dictation started\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Dictation stopped\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Bookmark response\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:name
        {"original":"\"Archived sessions\"","chinese":"","context":"prop:name"},
        // 待翻译 · prop:STOP_HOOKS_STATUS
        {"original":"\"Running Stop hooks\"","chinese":"","context":"prop:STOP_HOOKS_STATUS"},
        // 待翻译 · prop:resizeLabel
        {"original":"\"Resize plugin pane\"","chinese":"","context":"prop:resizeLabel"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t reconnect\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Apply (all models)\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Copied to clipboard\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:ariaLabel
        {"original":"\"Remove from message\"","chinese":"","context":"prop:ariaLabel"},
        // 待翻译 · prop:closeTooltip
        {"original":"\"Dismiss size notice\"","chinese":"","context":"prop:closeTooltip"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"Disk quota used up: \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:component
        {"original":"\"Run outside sandbox?\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:children
        {"original":"\"Overwrites the file.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:component
        {"original":"\"Enter the OAuth code\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Command is required.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t rewind code\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Refresh and continue\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Use: /focus [on|off]\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Sandbox setting saved\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:children
        {"original":"\"No browser tabs found\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"Nearly out of inodes: \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:component
        {"original":"\"Run hidden characters?\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t save the hook\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Tell us more (optional)\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t add the server\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"Command timed out after \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t remove the hook\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Sign-in command failed: \"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t load MCP servers\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Uninstalling didn't work.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t copy to clipboard\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:resizeLabel
        {"original":"\"Resize side question panel\"","chinese":"","context":"prop:resizeLabel"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t enable the server\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t remove the server\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn't send your request\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t disable the server\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Click to open the agent map\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Continue without refreshing\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Checking installed plugins…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Turning it on and updating…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Refreshing the marketplace…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:emptyMessage
        {"original":"\"No slash commands available\"","chinese":"","context":"prop:emptyMessage"},
        // 待翻译 · prop:onUse
        {"original":"\"Quote added to your message\"","chinese":"","context":"prop:onUse"},
        // 待翻译 · prop:component
        {"original":"\"Diagnostics: VSCode Problems\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"This is a folder, not a file.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Diagnostics: VS Code problems\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t clear authentication\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"The sign-in did not complete.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Connecting to claude.ai/code…\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn't send your request · \"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"After editing, restart Claude\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t submit the OAuth code\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:children
        {"original":"\"Creates the file or empties it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:component
        {"original":"\"Copying didn't work. Try again.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"The call had invalid parameters.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:onKeyDown
        {"original":"\"Couldn’t submit the callback URL\"","chinese":"","context":"prop:onKeyDown"},
        // 待翻译 · prop:component
        {"original":"\"Design-system access authorized.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:closeTooltip
        {"original":"\"Hide until you reload the window\"","chinese":"","context":"prop:closeTooltip"},
        // 待翻译 · prop:onUse
        {"original":"\"Quote added to the side question\"","chinese":"","context":"prop:onUse"},
        // 待翻译 · prop:onKeyDown
        {"original":"\"Answer needed before you continue\"","chinese":"","context":"prop:onKeyDown"},
        // 待翻译 · prop:children
        {"original":"\"Creates the file or overwrites it.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:component
        {"original":"\"Loading the options took too long.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Something went wrong while loading.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:BACKGROUND_NOTICES
        {"original":"\"Command did not complete within its \"","chinese":"","context":"prop:BACKGROUND_NOTICES"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"This command started in the sandbox \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:caution
        {"original":"\"The details have unusual characters.\"","chinese":"","context":"prop:caution"},
        // 待翻译 · prop:component
        {"original":"\"Advisor has reviewed the conversation\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:ariaLabel
        {"original":"\"Clear side questions from this editor\"","chinese":"","context":"prop:ariaLabel"},
        // 待翻译 · prop:component
        {"original":"\"This hook type cannot be edited here.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:BACKGROUND_NOTICES
        {"original":"\"Command running in background with ID: \"","chinese":"","context":"prop:BACKGROUND_NOTICES"},
        // 待翻译 · prop:BACKGROUND_NOTICES
        {"original":"\"Command was moved to the background (ID: \"","chinese":"","context":"prop:BACKGROUND_NOTICES"},
        // 待翻译 · prop:component
        {"original":"\"Advisor declined to advise on this request\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:children
        {"original":"\"Settings → Privacy & security → Microphone\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:LEADING_NOTICES
        {"original":"\"Ended instead of moving to the background: \"","chinese":"","context":"prop:LEADING_NOTICES"},
        // 待翻译 · prop:component
        {"original":"\"Sign in with the Cloud gateway to continue.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:error
        {"original":"\"Copying didn't work. Click Copy error again.\"","chinese":"","context":"prop:error"},
        // 待翻译 · prop:component
        {"original":"\"An agent failed · Click to open the agent map\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Couldn’t rewind code: No file checkpoint found\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Agents are working · Click to open the agent map\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:children
        {"original":"\"System Settings → Privacy & Security → Microphone\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:component
        {"original":"\"It's installed, but its options couldn't be read.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:OPEN_IN_EDITOR_DESCRIPTION
        {"original":"\"Press Enter to open the full text in an editor tab\"","chinese":"","context":"prop:OPEN_IN_EDITOR_DESCRIPTION"},
        // 待翻译 · prop:BACKGROUND_NOTICES
        {"original":"\"Command was manually backgrounded by user with ID: \"","chinese":"","context":"prop:BACKGROUND_NOTICES"},
        // 待翻译 · prop:component
        {"original":"\"This part of the file is too large to read at once.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"The memory dialog reply was not in the expected shape\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"The sandbox dialog reply was not in the expected shape\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"It's installed, but loading its options took too long.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Claude Code is not running, so the hook cannot be saved.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:SPARE_ENTER_NOTICE
        {"original":"\"That Enter didn’t send. Press Enter again to send the message.\"","chinese":"","context":"prop:SPARE_ENTER_NOTICE"},
        // 待翻译 · prop:component
        {"original":"\"Sign-in method pre-selected: API usage billing (Anthropic Console)\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Sign-in method pre-selected: Claude subscription (claude.ai account)\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"An agent is waiting for your permission · Click to open the agent map\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"It's installed, but Claude Code couldn't be started to load its options.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:FIRST_ENTER_NOTICE
        {"original":"\"Enter ignored: A request is waiting. Press Enter again to send the message.\"","chinese":"","context":"prop:FIRST_ENTER_NOTICE"},
        // 待翻译 · prop:component
        {"original":"\"Sign-in is managed by your organization and must be completed in the terminal.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Hooks are locked by a managed settings file, so this one cannot be edited here.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:AUTO_MODE_SAYS_NO
        {"original":"\"Permission for this action was denied by the Claude Code auto mode classifier. Reason: \"","chinese":"","context":"prop:AUTO_MODE_SAYS_NO"},
        // 待翻译 · prop:message
        {"original":"\"This hook lives in this folder's own settings.local.json, which the dialog cannot edit.\"","chinese":"","context":"prop:message"},
        // 待翻译 · prop:component
        {"original":"\"Saved, but this session still shows the previous value. It may not have picked the change up yet; reopen this dialog to check.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Saved, but this session still shows the previous state. It may not have picked the change up yet; reopen this dialog to check.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Saved, but this session still shows the previous value. A higher-priority setting may be overriding it, or the session hasn't picked the change up yet.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Saved to your user settings, but this session still shows the previous value. A project or managed setting may be overriding it, or the session hasn't picked the change up yet.\"","chinese":"","context":"prop:component"},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:component · 命中 5
        {"original":"`Switched to ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":5},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 2
        {"original":"`Couldn’t rewind code: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":2},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 2
        {"original":"`The change may not be saved: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":2},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:component · 命中 1
        {"original":"`Thought for ([^,\"'`]{1,60}?)s`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:component · 命中 1
        {"original":"`The file is too large to read at once \\(([^,\"'`]{1,60}?)\\)\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:warning · 命中 1
        {"original":"`The hook doesn’t run on ([^,\"'`]{1,60}?) while this field is filled\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:warning","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:confirmText · 命中 1
        {"original":"`Remove this hook from ([^,\"'`]{1,60}?) settings\\?`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:confirmText","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:component · 命中 1
        {"original":"`Saved to ([^,\"'`]{1,60}?) settings\\. If the change is not shown yet, Claude Code is still re-reading its settings; reopen this dialog to check\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        // 待翻译 · 语序风险高·需人工 · 静态段含介词/连词 · prop:component · 命中 1
        {"original":"`Now using browser \"([^,\"'`]{1,60}?)\" for Chrome actions\\.`","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"静态段含介词/连词","context":"prop:component","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 1
        {"original":"`Couldn't switch browser: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 1
        {"original":"`Couldn’t add the rule: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 1
        {"original":"`None is working · ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2) · prop:component · 命中 1
        {"original":"\"Authenticating…\",([^,\\]\\[]+),([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)","context":"prop:component","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 1
        {"original":"`Couldn’t restart Claude: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1},
        // 待翻译 · 语序风险低·可直译 · 尾部占位符,线性替换 · prop:component · 命中 1
        {"original":"`Couldn’t open the file: ([^,\"'`]{1,60}?)`","chinese":"","regex":true,"flags":"g","risk":"low","riskReason":"尾部占位符,线性替换","context":"prop:component","hits":1},
        // 待翻译 · prop:component
        {"original":"\"Alt+Y\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:action
        {"original":"\"Try it\"","chinese":"","context":"prop:action"},
        // 待翻译 · prop:signInLabel
        {"original":"\"Sign in\"","chinese":"","context":"prop:signInLabel"},
        // 待翻译 · prop:edit
        {"original":"\"Moving…\"","chinese":"","context":"prop:edit"},
        // 待翻译 · prop:send
        {"original":"\"Sending…\"","chinese":"","context":"prop:send"},
        // 待翻译 · prop:word
        {"original":"\"No output\"","chinese":"","context":"prop:word"},
        // 待翻译 · prop:words
        {"original":"\"Deny rule\"","chinese":"","context":"prop:words"},
        // 待翻译 · prop:label
        {"original":"\"Don’t ask\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"Open file\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:label
        {"original":"\"Ungrouped\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:running
        {"original":"\"Working · \"","chinese":"","context":"prop:running"},
        // 待翻译 · prop:running
        {"original":"\"Compacting…\"","chinese":"","context":"prop:running"},
        // 待翻译 · prop:send
        {"original":"\"Sending now.\"","chinese":"","context":"prop:send"},
        // 待翻译 · prop:empty
        {"original":"\"Enter a name\"","chinese":"","context":"prop:empty"},
        // 待翻译 · prop:label
        {"original":"\"Accept edits\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:close
        {"original":"\"Reload later\"","chinese":"","context":"prop:close"},
        // 待翻译 · prop:label
        {"original":"\"Create group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:signInLabel
        {"original":"\"Sign in again\"","chinese":"","context":"prop:signInLabel"},
        // 待翻译 · prop:action
        {"original":"\"Reload window\"","chinese":"","context":"prop:action"},
        // 待翻译 · prop:label
        {"original":"\"Move to group\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:button
        {"original":"\"Open claude.ai\"","chinese":"","context":"prop:button"},
        // 待翻译 · prop:waiting
        {"original":"\"Needs input · \"","chinese":"","context":"prop:waiting"},
        // 待翻译 · prop:children
        {"original":"\"Open first file\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:note
        {"original":"\"Invalid protocol\"","chinese":"","context":"prop:note"},
        // 待翻译 · prop:remove
        {"original":"\"Message removed.\"","chinese":"","context":"prop:remove"},
        // 待翻译 · prop:component
        {"original":"\"Reported, thanks\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:close
        {"original":"\"Don’t show again\"","chinese":"","context":"prop:close"},
        // 待翻译 · prop:words
        {"original":"\"Server overloaded\"","chinese":"","context":"prop:words"},
        // 待翻译 · prop:help
        {"original":"\"This project only\"","chinese":"","context":"prop:help"},
        // 待翻译 · prop:help
        {"original":"\"All your projects\"","chinese":"","context":"prop:help"},
        // 待翻译 · prop:label
        {"original":"\"Turn off new look\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:note
        {"original":"\"Invalid URL format\"","chinese":"","context":"prop:note"},
        // 待翻译 · prop:button
        {"original":"\"Resolve in Terminal\"","chinese":"","context":"prop:button"},
        // 待翻译 · prop:fixLabel
        {"original":"\"Open session to fix\"","chinese":"","context":"prop:fixLabel"},
        // 待翻译 · prop:failed
        {"original":"\"Shell command failed\"","chinese":"","context":"prop:failed"},
        // 待翻译 · prop:empty
        {"original":"\"Enter the instructions\"","chinese":"","context":"prop:empty"},
        // 待翻译 · prop:failed
        {"original":"\"Picture cannot be drawn\"","chinese":"","context":"prop:failed"},
        // 待翻译 · prop:action
        {"original":"\"Switch back in Settings\"","chinese":"","context":"prop:action"},
        // 待翻译 · prop:description
        {"original":"\"Open extension settings\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:closeTooltip
        {"original":"\"Dismiss settings warning\"","chinese":"","context":"prop:closeTooltip"},
        // 待翻译 · prop:words
        {"original":"\"No answer from the server\"","chinese":"","context":"prop:words"},
        // 待翻译 · prop:waiting
        {"original":"\"Waiting for your permission\"","chinese":"","context":"prop:waiting"},
        // 待翻译 · prop:children
        {"original":"\"Couldn’t load cloud sessions.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:sentence
        {"original":"\"Cloud gateway session expired.\"","chinese":"","context":"prop:sentence"},
        // 待翻译 · prop:edit
        {"original":"\"Message moved to the message box.\"","chinese":"","context":"prop:edit"},
        // 待翻译 · prop:description
        {"original":"\"Denies actions that need approval\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:sentence
        {"original":"\"Not signed in to the Cloud gateway.\"","chinese":"","context":"prop:sentence"},
        // 待翻译 · prop:sentence
        {"original":"\"Signed in. Send your message again.\"","chinese":"","context":"prop:sentence"},
        // 待翻译 · prop:description
        {"original":"\"Asks before edits and most commands\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:remove
        {"original":"\"Couldn’t remove the message. Try again.\"","chinese":"","context":"prop:remove"},
        // 待翻译 · prop:send
        {"original":"\"Couldn’t send the message now. Try again.\"","chinese":"","context":"prop:send"},
        // 待翻译 · prop:description
        {"original":"\"Explores and presents a plan before editing\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:description
        {"original":"\"Runs even dangerous commands without asking\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:help
        {"original":"\"Optional. One line about what the style does\"","chinese":"","context":"prop:help"},
        // 待翻译 · prop:description
        {"original":"\"Edits and deletes project files without asking\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:note
        {"original":"\"Integers must be within the safe integer range.\"","chinese":"","context":"prop:note"},
        // 待翻译 · prop:edit
        {"original":"\"Couldn’t move the message to the message box. Try again.\"","chinese":"","context":"prop:edit"},
        // 待翻译 · prop:help
        {"original":"\"Shows in the Output styles menu and becomes the file name\"","chinese":"","context":"prop:help"},
        // 待翻译 · prop:description
        {"original":"\"Runs what it judges lower-risk, blocks the rest, rarely asks\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:help
        {"original":"\"Added to Claude's system prompt whenever this style is active\"","chinese":"","context":"prop:help"},
        // 待翻译 · prop:problem
        {"original":"\"That doesn't look like the full code. Copy all of it, including the # in the middle.\"","chinese":"","context":"prop:problem"},
        // 待翻译 · prop:children
        {"original":"\"If this happens again, turn off “Claude Code: New Look” in your user settings, then reload the window.\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:problem
        {"original":"\"That's the address of a page, not the code. Open the URL above in your browser, and paste the code it shows.\"","chinese":"","context":"prop:problem"},
        // 待翻译 · prop:problem
        {"original":"\"That code looks like it's from another sign-in attempt. Open the URL above in your browser, and paste the code it shows.\"","chinese":"","context":"prop:problem"},
        // 待翻译 · prop:problem
        {"original":"\"That's a web address, not the code. If it's a sign-in link, open it in your browser. If a page then shows a code, paste it here.\"","chinese":"","context":"prop:problem"},
        // 待翻译 · prop:problem
        {"original":"\"That looks like a verification code. Enter it in your browser, on the page that asks for it. If a page then shows a longer code, paste it here.\"","chinese":"","context":"prop:problem"},
        // 待翻译 · prop:description
        {"original":"\"Open the mode menu and choose Accept edits. Shift+Tab in the message box switches modes too. Then send a prompt and watch Claude edit without stopping.\"","chinese":"","context":"prop:description"},
        // 待翻译 · prop:sentence
        {"original":"\"Nothing was sent: this session can’t continue on your current sign-in. To continue it here, sign in again with the account or API key it began with, or start a new session. A copy sends this session’s earlier messages with your current sign-in.\"","chinese":"","context":"prop:sentence"},
        // 待翻译 · 语序风险高·需人工 · 多占位符(2)+静态段含介词/连词 · prop:children · 命中 1
        {"original":"([^,\\]\\[]+),\"in \",([^,\\]\\[]+)","chinese":"","regex":true,"flags":"g","risk":"high","riskReason":"多占位符(2)+静态段含介词/连词","context":"prop:children","hits":1},
        // 待翻译 · 语序风险中·需复核 · 句中占位符 · prop:children · 命中 1
        {"original":"\"Resets \",([^,\\]\\[]+),\", \"","chinese":"","regex":true,"flags":"g","risk":"medium","riskReason":"句中占位符","context":"prop:children","hits":1},
        // 待翻译 · neutral
        {"original":"\"Show more\"","chinese":"","context":"neutral"},
        // 待翻译 · prop:aria-label
        {"original":"\"file\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"more\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:label
        {"original":"\"diff\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:children
        {"original":"\"auto\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:showNotification
        {"original":"\"error\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:children
        {"original":"\"manual\"","chinese":"","context":"prop:children"},
        // 待翻译 · prop:aria-label
        {"original":"\"Text of\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"New file\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Stopped: \"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"unchanged\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:title
        {"original":"\"checking…\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:title
        {"original":"\"not loaded\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:aria-label
        {"original":"\"more removed\"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:aria-label
        {"original":"\"Not applied: \"","chinese":"","context":"prop:aria-label"},
        // 待翻译 · prop:DELIVERED
        {"original":"\"SECURITY WARNING\"","chinese":"","context":"prop:DELIVERED"},
        // 待翻译 · prop:component
        {"original":"\"The list was not read.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:component
        {"original":"\"Claude Code did not answer in time.\"","chinese":"","context":"prop:component"},
        // 待翻译 · prop:label
        {"original":"\"limit\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:showNotification
        {"original":"\"status\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:label
        {"original":"\"Move up\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:title
        {"original":"\"Built-in\"","chinese":"","context":"prop:title"},
        // 待翻译 · prop:label
        {"original":"\"Move down\"","chinese":"","context":"prop:label"},
        // 待翻译 · prop:showNotification
        {"original":"\"Select text in a reply first.\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:showNotification
        {"original":"\"Hold Shift while dragging to drop files into Claude Code\"","chinese":"","context":"prop:showNotification"},
        // 待翻译 · prop:showNotification
        {"original":"\"The usage fix wasn’t fully sent. Open usage and try again.\"","chinese":"","context":"prop:showNotification"},
    ],
};

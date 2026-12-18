const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const Locator = require('./lib/locator');
const Translator = require('./lib/translator');
const BackupManager = require('./lib/backup');
const ConfigManager = require('./lib/config');

/**
 * 原子写入：先写临时文件再 rename，防止中途失败导致文件损坏
 */
function atomicWriteSync(filePath, content) {
    const tmpPath = filePath + '.tmp';
    fs.writeFileSync(tmpPath, content, 'utf8');
    fs.renameSync(tmpPath, filePath);
}

/**
 * 扩展激活时调用
 */
async function activate(context) {
    console.log('Claude Code 汉化扩展已激活');

    const config = new ConfigManager();
    const locator = new Locator(config);
    const backup = new BackupManager(config);
    const translator = new Translator(config);

    // 状态栏按钮
    const statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Right,
        100
    );
    statusBarItem.text = "$(globe) Claude Code 汉化";
    statusBarItem.tooltip = "Claude Code 汉化：点击显示命令";
    statusBarItem.command = 'claudeCodeZhCn.showMenu';
    statusBarItem.show();
    context.subscriptions.push(statusBarItem);

    // 注册命令：应用汉化
    let applyCommand = vscode.commands.registerCommand(
        'claudeCodeZhCn.applyTranslation',
        async () => {
            await applyTranslation(locator, translator, backup, config);
        }
    );
    context.subscriptions.push(applyCommand);

    // 注册命令：还原原版
    let restoreCommand = vscode.commands.registerCommand(
        'claudeCodeZhCn.restoreOriginal',
        async () => {
            await restoreOriginal(locator, backup, config);
        }
    );
    context.subscriptions.push(restoreCommand);

    // 注册命令：打开配置
    let configCommand = vscode.commands.registerCommand(
        'claudeCodeZhCn.openConfig',
        () => {
            vscode.commands.executeCommand(
                'workbench.action.openSettings',
                'claudeCodeZhCn'
            );
        }
    );
    context.subscriptions.push(configCommand);

    // 注册命令：状态栏点击 → 弹出本扩展自己的命令菜单（QuickPick，不依赖文本过滤）
    let showMenuCommand = vscode.commands.registerCommand(
        'claudeCodeZhCn.showMenu',
        async () => {
            const pick = await vscode.window.showQuickPick(
                [
                    { label: '$(check) 应用汉化', description: '将翻译规则应用到 Claude Code', command: 'claudeCodeZhCn.applyTranslation' },
                    { label: '$(history) 重新加载汉化', description: '还原后重新应用（强制）', command: 'claudeCodeZhCn.reloadExtension' },
                    { label: '$(discard) 还原原版', description: '将已汉化的文件还原为原版', command: 'claudeCodeZhCn.restoreOriginal' },
                    { label: '$(gear) 打开配置', description: '打开扩展设置', command: 'claudeCodeZhCn.openConfig' },
                    { label: '$(window) 重启窗口', description: '重新加载 VS Code 窗口（等同 Developer: Reload Window）', command: 'workbench.action.reloadWindow' },
                    { label: '$(refresh) 重载页面', description: '重载所有 Webview（含 Claude Code），立即用上新汉化，无需重启窗口', command: 'workbench.action.webview.reloadWebviewAction' },
                ],
                { placeHolder: 'Claude Code 汉化' }
            );
            if (pick) vscode.commands.executeCommand(pick.command);
        }
    );
    context.subscriptions.push(showMenuCommand);

    // 注册命令：重新加载汉化
    let reloadCommand = vscode.commands.registerCommand(
        'claudeCodeZhCn.reloadExtension',
        async () => {
            // 强制重新汉化：有备份时先还原再汉化
            await applyTranslation(locator, translator, backup, config, false, true);
        }
    );
    context.subscriptions.push(reloadCommand);

    // 监听 Claude Code 扩展的安装/更新
    vscode.extensions.onDidChange(async () => {
        if (config.get('autoApplyOnUpdate')) {
            const claudeExt = vscode.extensions.getExtension(
                config.get('claudeCodeExtensionId')
            );
            if (claudeExt) {
                setTimeout(async () => {
                    await applyTranslation(locator, translator, backup, config, true);
                }, 1000);
            }
        }
    });

    // 启动时自动应用汉化
    if (config.get('autoApplyOnStartup')) {
        // 延迟执行，确保所有扩展都已加载
        setTimeout(async () => {
            await applyTranslation(locator, translator, backup, config, true);
        }, 2000);
    }
}

/**
 * 应用汉化
 * @param {boolean} silent - 静默模式（启动时自动调用）
 * @param {boolean} forceReapply - 强制重新汉化（重新加载命令使用）
 */
async function applyTranslation(locator, translator, backup, config, silent = false, forceReapply = false) {
    let result;
    try {
        // 进度通知在回调返回后立即关闭；成功/失败提示在进度结束后再弹出，
        // 避免对话框 await 用户点击期间进度通知一直滞留
        result = await vscode.window.withProgress(
            {
                location: vscode.ProgressLocation.Notification,
                title: 'Claude Code 汉化',
                cancellable: false,
            },
            async (progress) => {
                const report = (message, increment) => {
                    progress.report({ message, increment });
                    console.log('[汉化进度]', message);
                };
                return applyTranslationInner(locator, translator, backup, config, silent, forceReapply, report);
            }
        );
    } catch (error) {
        vscode.window.showErrorMessage(
            `汉化应用失败：${error.message}`
        );
        console.error(error);
        return;
    }

    // 通知用户（进度已结束）
    if (result) {
        if (silent) {
            // 静默自动应用成功（首次安装 / 上游更新后）→ 自动重载页面让新翻译生效，
            // 不弹通知（每次启动都弹会很烦）；已汉化跳过时 result 为 undefined，不会误触发
            vscode.commands.executeCommand('workbench.action.webview.reloadWebviewAction');
        } else if (config.get('showNotifications')) {
            const choice = await vscode.window.showInformationMessage(
                '汉化应用成功！需要重新打开新的聊天窗口、重载页面或者重新加载窗口以生效。',
                '重载页面', '立即重新加载', '稍后'
            );
            if (choice === '重载页面') {
                vscode.commands.executeCommand('workbench.action.webview.reloadWebviewAction');
            } else if (choice === '立即重新加载') {
                vscode.commands.executeCommand('workbench.action.reloadWindow');
            }
        }
    }
}

async function applyTranslationInner(locator, translator, backup, config, silent, forceReapply, report) {
        // 定位 Claude Code 扩展
        report('正在定位 Claude Code 扩展…');
        const claudePath = await locator.findClaudeCodeExtension();
        if (!claudePath) {
            vscode.window.showErrorMessage(
                'Claude Code 扩展未安装或未找到'
            );
            return;
        }

        // 找到 webview 文件
        report('正在读取 webview 文件…');
        const mainFilePath = locator.findMainFile(claudePath);
        if (!mainFilePath) {
            vscode.window.showErrorMessage(
                '未找到 Claude Code 扩展的 webview 文件'
            );
            return;
        }

        // 检查是否已汉化（备份文件存在则说明已汉化）
        const hasExistingBackup = backup.hasBackup(mainFilePath);

        if (hasExistingBackup) {
            if (silent && !forceReapply) {
                // 静默模式下，已汉化则跳过
                console.log('检测到备份文件，已汉化，跳过重复汉化');
                return;
            }

            if (forceReapply) {
                // 强制重新汉化：先还原备份，再重新汉化
                console.log('强制重新汉化：先还原备份');
                report('正在还原备份…');
                await backup.restoreBackup(mainFilePath);
            }
        }

        // 创建备份（如果没有现有备份）
        if (config.get('createBackup') && !hasExistingBackup) {
            report('正在创建备份…');
            const backupCreated = await backup.createBackup(mainFilePath);
            if (!backupCreated) {
                const choice = await vscode.window.showWarningMessage(
                    '备份创建失败，是否继续？',
                    '继续', '取消'
                );
                if (choice !== '继续') return;
            }
        }

        // 读取文件内容
        let content = fs.readFileSync(mainFilePath, 'utf8');

        // 应用三阶段汉化（onProgress 细粒度上报：每 150 条规则一次）
        report('正在应用翻译规则…');
        content = await translator.translate(content, (message) => report(message));

        // 写入文件（原子写入：临时文件 + rename，防止中途失败导致文件损坏）
        report('正在写入 webview 文件…');
        atomicWriteSync(mainFilePath, content);

        // 翻译 package.json 中的设置面板文本
        const packageJsonPath = locator.findPackageJson(claudePath);
        if (packageJsonPath) {
            report('正在翻译设置面板…');
            const hasPkgBackup = backup.hasBackup(packageJsonPath);
            if (forceReapply && hasPkgBackup) {
                await backup.restoreBackup(packageJsonPath);
            }
            if (config.get('createBackup') && !hasPkgBackup) {
                await backup.createBackup(packageJsonPath);
            }
            let pkgContent = fs.readFileSync(packageJsonPath, 'utf8');
            pkgContent = await translator.translatePackageJson(pkgContent);
            atomicWriteSync(packageJsonPath, pkgContent);
            console.log('package.json 汉化完成');
        }

        return true;
    }

/**
 * 还原原版
 */
async function restoreOriginal(locator, backup, config) {
    try {
        // 定位 Claude Code 扩展
        const claudePath = await locator.findClaudeCodeExtension();
        if (!claudePath) {
            vscode.window.showErrorMessage(
                'Claude Code 扩展未安装或未找到'
            );
            return;
        }

        // 找到 webview 文件
        const mainFilePath = locator.findMainFile(claudePath);
        if (!mainFilePath) {
            vscode.window.showErrorMessage(
                '未找到 Claude Code 扩展的 webview 文件'
            );
            return;
        }

        // 还原备份
        const restored = await backup.restoreBackup(mainFilePath);
        if (!restored) {
            vscode.window.showErrorMessage(
                '备份文件不存在，无法还原'
            );
            return;
        }

        // 还原 package.json 备份
        const packageJsonPath = locator.findPackageJson(claudePath);
        if (packageJsonPath && backup.hasBackup(packageJsonPath)) {
            await backup.restoreBackup(packageJsonPath);
            console.log('package.json 已还原');
        }

        // 通知用户
        if (config.get('showNotifications')) {
            const choice = await vscode.window.showInformationMessage(
                '已还原到原版！需要重新打开新的聊天窗口、重载页面或者重新加载窗口以生效。',
                '重载页面', '立即重新加载', '稍后'
            );
            if (choice === '重载页面') {
                vscode.commands.executeCommand('workbench.action.webview.reloadWebviewAction');
            } else if (choice === '立即重新加载') {
                vscode.commands.executeCommand('workbench.action.reloadWindow');
            }
        }
    } catch (error) {
        vscode.window.showErrorMessage(
            `还原失败：${error.message}`
        );
        console.error(error);
    }
}

/**
 * 扩展停用时调用
 */
function deactivate() {
    console.log('Claude Code 汉化扩展已停用');
}

module.exports = {
    activate,
    deactivate
};

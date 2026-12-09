// 最小 ESLint flat config：只做基础卫生检查，不引入风格规则。
// 生成物（scripts/out）、依赖、打包产物不参与 lint。
module.exports = [
    {
        ignores: ['node_modules/**', 'scripts/out/**', '*.vsix', '.vscode-test/**'],
    },
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'script',
        },
        rules: {
            'no-unused-vars': ['warn', { args: 'none' }],
            'no-constant-condition': 'warn',
            'no-dupe-keys': 'error',
            'no-unreachable': 'error',
        },
    },
];

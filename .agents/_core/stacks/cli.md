# Stack: CLI

- 在 `src/index.ts` 注册命令，命令实现放
  `src/commands/`。名称、版本和可执行入口以 `package.json` 为准。
- 参数校验交给 Commander。正常结果写 stdout，错误写 stderr 并返回非零退出码。
- 沿用项目的语言约定。交互命令要处理取消，删除或覆盖前需确认或显式传入
  `--force`。
- 用 `pnpm test` 验证构建后的命令。改动包入口时，打包后在另一个项目安装验证。

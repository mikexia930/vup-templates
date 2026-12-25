# Node.js 命令行工具

使用 Node.js 22.12+。在工作区根目录安装依赖，再进入应用目录运行：

```bash
pnpm dev --help
pnpm dev greet Ada --lang zh-CN
pnpm dev greet Ada --lang en-US
pnpm test
```

`src/index.ts` 注册命令，名称和版本来自 `package.json`。示例在
`src/commands/greet.ts`，演示必填参数、语言选项和输出。正常结果写入 stdout，Commander 将参数错误写入 stderr 并返回非零退出码。

`pnpm test` 先用 TypeScript 构建，再运行命令测试。用 `pnpm build:watch`
监听改动，`pnpm start --help` 查看已构建的命令。

## 本地安装验证

运行 `pnpm build` 和 `pnpm pack`，在另一个项目中用 `pnpm add <压缩包路径>`
安装，再运行 `pnpm exec <包名> --help`。包默认私有，验证无需发布。

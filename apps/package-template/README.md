# TypeScript 工具包

在工作区根目录安装依赖，在包目录运行 `pnpm dev` 监听构建，或运行 `pnpm test`
构建并验证 ESM 和 CommonJS 入口。

`src/index.ts` 是公开入口。用自己的函数和类型替换 `unique` 示例，同时更新
`test/index.test.mjs`。只有需要独立子路径时，才同时添加 tsup 入口和
`package.json` 的 `exports`。

## 使用

先构建工具包，并在使用方声明依赖。将 `my-utils` 替换为实际包名。

```ts
import { unique } from 'my-utils';

unique([3, 1, 3, 2]); // [3, 1, 2]
```

`pnpm build` 输出 ESM、CommonJS 和对应类型声明到 `.output/`。默认包为私有，运行
`pnpm pack` 可在本地检查打包内容。

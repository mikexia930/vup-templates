# Nuxt 应用模板

基于 Nuxt 4、Vue 3 和 TypeScript，支持服务端渲染（SSR）和静态生成（SSG）。

## 运行与检查

在工作区根目录运行 `pnpm install`，再进入应用目录运行 `pnpm dev`。

打开 `http://localhost:9303/` 或
`/zh-CN/`，首页会跳转到对应语言的任务清单。勾选任务会更新进度和筛选结果。切换语言保留当前操作，刷新后重置。

```bash
pnpm type-check
pnpm lint
pnpm format:check
pnpm test
```

`pnpm test` 先生成静态页面，再用 `node --test`
自动发现测试。示例测试检查双语跳转和首屏任务，请留空
`NUXT_PUBLIC_API_BASE`。删除全部测试后，命令仍会生成静态页面，测试数为 0。

## 替换首页

1. 在 `src/pages/index.vue` 中移除跳转，写入业务首页。
2. 删除 `src/pages/demo.vue`、`src/api/demo.ts` 和
   `src/server/api/template-demo/`。
3. 将 `i18n/locales/` 下两个 JSON 文件的 `demo`
   文案替换成业务文案。保留语言文件和 `src/app.vue`。
4. 将 `test/demo.test.mjs` 换成业务测试，例如
   `test/home.test.mjs`。无需修改脚本。
5. 运行上面的检查和 `pnpm build`。预览时确认 `/` 和 `/zh-CN/`
   显示新首页，原示例路由和接口已移除。

## 示例接口

`src/api/demo.ts` 用 `useFetch` 获取首屏数据。默认请求内置的
`/api/template-demo/tasks`，按 `locale`
返回对应语言的任务。静态站点更新内置数据后需要重新生成。

配置 `NUXT_PUBLIC_API_BASE` 后，示例直接请求该地址下的
`/template-demo/tasks`。跨域时需允许浏览器访问。示例读取 `code` 为 0 的 `data`
数组，每项包含 `id`、`title` 和 `status`。只有 `done`
计入已完成。请求失败时可重试。

## 构建

测试和构建都会写入 `.output`，请在测试后构建交付产物。

- SSR 用 `pnpm build` 构建，运行 `pnpm preview` 预览。
- 静态站点用 `pnpm generate` 生成，产物在 `.output/public/`。
- 部署到子目录时设置 `NUXT_APP_BASE_URL`，例如 `/admin/`。

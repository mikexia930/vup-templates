# Nuxt 应用模板

基于 Nuxt 4、Vue
3 和 TypeScript。双语任务清单使用 Nuxt 文件路由和内置接口，支持服务端渲染（SSR）和静态生成（SSG）。

## 运行与检查

在工作区根目录运行 `pnpm install`，再进入应用目录。

```bash
pnpm dev
pnpm type-check
pnpm lint
pnpm format:check
pnpm test
```

打开 `http://localhost:9303/demo` 或
`/zh-CN/demo`。勾选任务后，进度和筛选结果会同步更新。切换语言会保留当前操作，刷新后重置。

`pnpm test`
用内置数据生成静态页面，检查中英文首页跳转、任务内容和完成状态。测试时留空
`NUXT_PUBLIC_API_BASE`。测试和构建都会写入 `.output`，按需执行最后一步。

- SSR 用 `pnpm build` 构建，运行 `pnpm preview` 预览。
- 静态站点用 `pnpm generate` 生成，产物在
  `.output/public/`。内置数据变化后需要重新生成。
- 部署到子目录时，设置 `NUXT_APP_BASE_URL`，例如 `/admin/`。

## 从示例开始开发

- `src/pages/index.vue` 用 `useLocalePath`
  跳转到当前语言的示例页。默认语言为英语，中文路由带 `/zh-CN` 前缀。
- `src/pages/demo.vue` 用 `useState`
  在两种语言的路由之间保留筛选条件和勾选状态。页面文案在 `i18n/locales/`。
- `src/api/demo.ts` 用 `useFetch`
  获取首屏数据。浏览器复用服务端或静态页面中的数据。
- `src/server/api/template-demo/tasks.get.ts` 提供
  `/api/template-demo/tasks`，按 `locale` 返回对应语言的示例任务。

配置 `NUXT_PUBLIC_API_BASE` 后，示例直接请求该地址下的
`/template-demo/tasks`。跨域时需允许浏览器访问。示例约定 `code` 为 0 时读取
`data` 数组，每项包含 `id`、`title` 和 `status`。只有 `done`
计入已完成。请求失败时页面提供重试，登录和鉴权由项目决定。

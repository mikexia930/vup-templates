# Nuxt SSR 应用模板

基于 Nuxt 4 + Vue 3 + TypeScript 的应用模板，面向 SSR /
SSG 网站、内容型应用和需要 Nuxt 文件路由约定的前端项目。

## 技术定位

- **主语是 Nuxt**：保留 `pages/`、`components/`、`stores/`、`api/`
  等 Nuxt 约定目录，不强行迁移到 `modules/`。
- 首屏用 `useFetch` 或 `useAsyncData` 获取数据，交互请求按需使用 `$fetch`。
- **i18n 使用 Nuxt 模块**：语言文件使用 `zh-CN` / `en-US`，由 `@nuxtjs/i18n`
  管理本地化路由。
- **样式优先走模板基座**：demo 使用 Tailwind CSS 和
  `_shared/assets/styles/theme` 语义色，覆盖不了的场景才补少量原生 CSS。
- **Nuxt modules 负责集成**：Pinia、i18n、Element Plus 都通过 Nuxt
  modules 注册，不使用 Vue SPA 的 `app.use` 方式。

## 快速开始

```bash
pnpm install
pnpm dev
```

默认开发地址：

```txt
http://localhost:9303
```

构建与预览：

```bash
pnpm build
pnpm generate
pnpm preview
```

质量检查：

```bash
pnpm type-check
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check
```

## 目录结构

```txt
src/
├── api/
│   └── demo.ts            # useDemoTasks 与任务接口契约
├── components/
│   └── demo/              # demo 高内聚区块组件
├── pages/
│   ├── demo.vue           # /demo
│   └── index.vue          # 重定向到 /demo
├── server/
│   └── api/template-demo/ # demo 内置接口
├── stores/
│   └── demo/
│       └── index.ts       # demo Pinia 状态
└── app.vue

i18n/
└── locales/
    ├── en-US.json
    └── zh-CN.json
```

## 首屏数据

`src/components/demo/DemoRuntime.vue` 调用 `src/api/demo.ts` 中的
`useDemoTasks`。SSR 和静态生成都会把任务写入页面，浏览器复用首屏数据。静态站点不会运行 Nitro 服务，更新内置任务数据后需要重新生成。

默认读取 `/api/template-demo/tasks`。如配置
`NUXT_PUBLIC_API_BASE`，则从该地址下的 `/template-demo/tasks`
读取。`code`、`message` 和 `data`
是示例接口的约定。其他接口按各自契约处理，模板不代管登录凭证，也不在 401 时跳转。

## 国际化

- 语言文件：`i18n/locales/en-US.json`、`i18n/locales/zh-CN.json`
- 默认语言：`en-US`
- 路由策略：`prefix_except_default`

## 验收建议

`pnpm test`
用内置示例数据生成静态页面，检查中英文首页跳转和首屏任务内容。测试使用默认的空
`NUXT_PUBLIC_API_BASE` 配置。静态生成会写入 `.output`，如需 SSR 产物，测试后运行
`pnpm build`。

- 打开 `/` 和 `/zh-CN/`，确认分别进入 `/demo` 和
  `/zh-CN/demo`。浏览器语言偏好可能影响根路径的首次跳转。
- 在运行示例中切换语言，确认地址、当前语言和标题同步变化。
- 验证任务列表、空态和失败后的重试。

## 相关文档

- [Nuxt](https://nuxt.com/)
- [Vue 3](https://vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Nuxt i18n](https://i18n.nuxtjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ofetch](https://github.com/unjs/ofetch)

## 许可证

MIT License

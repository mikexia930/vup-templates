# Vue SPA 模板

基于 Vue 3、TypeScript 和 Vite。双语任务清单可直接运行，无需后端或共享包。

## 运行与检查

在工作区根目录运行 `pnpm install`，再进入应用目录。

```bash
pnpm dev
pnpm test
pnpm type-check
pnpm lint
pnpm format:check
pnpm build
```

打开 `http://localhost:9301` 会跳转到
`/demo`。勾选任务后，进度和筛选结果会同步更新。切换语言会保留当前筛选。任务数据只保存在当前页面，刷新或离开后重置。

`auto-imports.d.ts` 由 Vite 插件生成并随模板提交，首次构建前也能检查类型。

## 从示例开始开发

从 `src/router/routes.ts` 找到页面入口。路由通过 `src/modules/demo/index.ts`
加载页面，模块内部包含：

- `views/DemoPage.vue` 管理交互和页面状态。跨页面共享状态时再使用 Pinia。
- `tasks.ts` 提供本地数据和筛选逻辑，`tasks.test.mjs` 验证筛选与重置行为。
- `locales/` 存放中英文文案，由 `src/locales/` 按模块名自动聚合。

### 替换首页

1. 创建自己的首页。在 `src/router/routes.ts` 中让 `/` 指向新页面，移除 `/demo`
   路由和 `loadDemoPage` 导入。保留最后的 404 路由。
2. 删除 `src/modules/demo/`。示例数据、文案和测试会一起移除。
3. 运行 `pnpm test` 和
   `pnpm build`，打开首页和一个不存在的地址，确认 404 页可以返回首页。

## 请求层约定

`src/api/request.ts`
基于原生 fetch，默认请求当前站点并解析 JSON。需要接口前缀时，在应用的
`.env.local` 中设置 `VITE_API_BASE_URL=/api`，此时 `request.get('/tasks')` 请求
`/api/tasks`。未设置新变量时仍读取旧的 `VITE_API_BASE`。

- `Accept-Language` 默认跟随当前界面语言，调用方可以覆盖。
- 成功的 HEAD 请求和 204、205 响应返回
  `undefined`。其他成功响应按 JSON 解析，格式错误会抛出异常。
- HTTP 错误保留 `error.status`。模板不读写登录凭证，鉴权和 401 处理由项目决定。
- 业务接口函数和类型放在
  `src/modules/<name>/api/`。按实际接口定义返回类型，多个模块共用时再提取到
  `src/api/types.ts`。

内置 fetch 支持传入 `AbortController` 的 `signal` 取消请求。

## 可选能力

在工作区根目录运行下列命令，按需选择对应的包或示例。

- `vup package add http` 添加 `@vup/http`。接入后，搜索等场景可以用
  `mode: 'takeLatest'` 和固定 `cancelKey` 取消上次请求，其他请求默认并行。
- `vup package add ui` 添加 `@vup/ui`。按包内 README 注册所需组件。
- `vup example add mock`、`vup example add pwa`、`vup example add qiankun`
  分别添加 MSW、PWA 和微前端子应用示例。

添加共享包后，在应用的 `package.json` 中声明对应的 `workspace:*`
依赖，在根目录运行
`pnpm install`，再按包内 README 接入。详见[工作区 README](../../README.md)。

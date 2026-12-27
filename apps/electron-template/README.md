# Electron 桌面应用模板

基于 Electron Forge、Vue
3、TypeScript 和 Vite。双语首页展示当前应用和运行环境的版本，不需要后端。

## 快速开始

在工作区根目录运行 `pnpm install`。如果 pnpm 10 提示跳过 `electron`
的安装脚本，在根目录运行 `pnpm approve-builds`，核对并批准 `electron`
安装桌面运行时。其他依赖按项目需要决定。

进入应用目录执行：

```bash
pnpm dev
pnpm test
pnpm type-check
pnpm lint
pnpm format:check
pnpm build
```

开发窗口自动打开开发者工具。打包后从 `out/`
启动应用，确认能显示应用版本、读取运行时信息，开发者工具保持关闭。桌面端读取失败时可重试，普通浏览器预览使用占位数据。

`pnpm build` 生成本机应用。`pnpm make`
按 Forge 配置制作安装包，发布前另行配置发布目标。

## 从首页追踪一次调用

1. `src/renderer/router/routes.ts` 使用 Hash 路由，默认进入
   `#/demo`。`modules/demo/index.ts` 加载 `views/DemoPage.vue`。
2. 页面启动或点击刷新时，`modules/demo/api/demo.ts` 调用
   `window.electronTemplate.getRuntimeInfo()`。加载和错误状态由页面管理。
3. `src/preload.ts` 通过 `contextBridge` 暴露这个方法。`src/main.ts` 处理
   `app:get-runtime-info`，返回应用版本、平台和运行时版本。返回类型见
   `src/renderer/types/electron.ts`。

新增桌面能力时，按需增加主进程处理函数和预加载方法。渲染进程只调用这些方法，不直接访问 Node 或 Electron。

## 替换首页

以下路径相对于 `src/renderer/`。

1. 创建业务首页。在 `router/routes.ts` 中让 `/` 加载新页面，移除 `loadDemoPage`
   导入和 `/demo` 路由，保留最后的兜底路由。
2. 删除
   `modules/demo/`。示例页面、桥接调用测试及中英文文案会一起移除。应用仍可使用预加载接口，模块文案由
   `locales/` 自动聚合。
3. 运行 `pnpm test`、`pnpm type-check` 和
   `pnpm build`。打开打包后的应用，确认新首页正常，访问 `#/demo`
   后可以从兜底页返回首页。

## 渲染进程请求

示例无需后端。接入业务接口时，在应用的 `.env.local` 中配置
`VITE_API_BASE_URL=https://api.example.com/v1`，然后重启开发服务或重新打包。未设置时兼容
`VITE_API_BASE`。

- `src/renderer/api/request.ts` 中的 `request.get('/tasks')` 会请求
  `https://api.example.com/v1/tasks`。直接传完整地址可跳过前缀。
- 开发窗口支持相对前缀。打包后页面通过 `file://`
  加载，请使用完整的 HTTP(S) 地址，并按后端要求配置跨域访问。
- `Accept-Language`
  跟随界面语言，调用方可覆盖。请求层不读写登录凭证。HTTP 错误保留
  `error.status`，由业务决定如何处理 401。
- 成功的 HEAD 请求和 204、205 响应返回 `undefined`，其他成功响应按 JSON 解析。

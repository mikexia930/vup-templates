# 用 MSW 模拟浏览器请求

在 VUP 项目中运行 `vup example add mock` 并选择 `example-mock`，然后执行
`pnpm install`。进入示例目录运行 `pnpm dev`，访问 `http://localhost:9391`。

页面默认加载四条任务。勾选 “Force error
response” 并重新加载会得到 500，取消勾选后可重试。 `VITE_ENABLE_MOCK=false`
可关闭拦截。生产构建不会启动 MSW。

## 接入自己的应用

1. 在使用方安装 `msw` 开发依赖，并在该应用目录运行 `pnpm exec msw init public`
   生成浏览器 Worker。本示例已经包含该文件。
2. 参考 `src/mocks/handlers.ts` 定义项目自己的接口和响应。`src/mocks/browser.ts`
   负责创建 Worker。
3. 按 `src/main.ts`
   在开发环境动态导入，并等待 Worker 启动后再挂载应用。页面仍使用正常请求路径。

旧项目已有的 Mock 包不会被自动移除。迁移前先保留自定义处理函数，验证成功和错误分支后再移除旧依赖。

# Stack: Vue

- 目标目录通常是 `apps/<app>/`。
- `src/api/request.ts` 默认使用 fetch。成功的 HEAD 请求和 204、205 响应返回
  `undefined`。
- 业务模块放 `src/modules/<name>/`，通过 `index.ts` 暴露页面等公共入口。
- 在 `src/router/` 注册路由，模块文案由 `src/locales/` 自动聚合。
- 页面内状态用 `ref` 或 `reactive`，跨页面共享时再考虑 Pinia。
- 按实际需求创建目录。已有菜单、权限或 Mock 时，核对相关接入点。
- 已接入 `@vup/ui` 时沿用 `V*` 组件。
- Vite 环境变量使用 `VITE_` 前缀。
- 已配置 auto-import 时，不重复 import Vue/Pinia/router/i18n 常用 API。

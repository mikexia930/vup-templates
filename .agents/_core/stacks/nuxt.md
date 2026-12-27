# Stack: Nuxt

- `src/pages/` 和 `src/server/api/`
  按文件路径注册页面和服务端接口。需要分组时按业务域建子目录，无需另建
  `src/modules/`。
- 多语言跳转用 `useLocalePath` 保留当前语言，文案放在 `i18n/locales/`。
- 业务请求放在 `src/api/`。首屏用 `useFetch` 或 `useAsyncData`，交互请求用
  `$fetch`。
- 页面内状态用 `ref` 或 `reactive`，跨路由共享时可用
  `useState`。避免在模块顶层保存用户状态。
- 路由守卫放在 `src/middleware/`。运行时配置用 `runtimeConfig`，仅公开变量使用
  `NUXT_PUBLIC_`。
- 改动首屏时检查服务端输出和浏览器接管后的交互。静态站点还要验证生成产物。

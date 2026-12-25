# Stack: Capacitor

- 默认使用 Vue Router 和 `RouterView`。使用 `VMRouterOutlet` 时在应用内安装
  `@ionic/vue-router` 并切换路由工厂。
- 请求层沿用 `src/api/request.ts`。
- 业务模块按 Vue 前端规则放 `src/modules/<module>/`，除非项目已有不同风格。
- 已接入移动端 UI 包时使用 `@vup/ui-mobile` 的 `VM*` 组件。
- 注意 safe area、触摸反馈、移动端 loading 和错误提示。
- 改动权限或打包配置前先确认目标平台。原生插件按需安装，变更后执行
  `pnpm exec cap sync`。

# Stack: Capacitor

- 业务模块放在 `src/modules/<name>/`，从 `index.ts` 导出页面入口，在
  `src/router/routes.ts` 注册。模块的 `locales/zh-CN.ts` 和 `locales/en-US.ts`
  自动加载。
- 默认使用 Vue Router 和 `RouterView`。使用 `VMRouterOutlet` 时在应用内安装
  `@ionic/vue-router` 并切换路由工厂。
- 复用 `src/api/request.ts`。原生端业务接口需要完整的 HTTP(S) 地址。
- 改动权限或打包配置前先确认目标平台。插件按需安装，用 `pnpm ios:build` 或
  `pnpm android:build` 构建并同步到原生工程。
- 从用户操作检查触控、安全区域和失败反馈。原生能力需在目标平台验证，申请权限时也要检查用户拒绝后的表现。

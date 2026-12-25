# Capacitor 应用模板

基于 Capacitor、Vue 3 和 TypeScript。

双语首页显示实际平台、运行方式和视口尺寸，无需后端或额外原生插件。

## 快速开始

在工作区根目录运行 `pnpm install`，进入应用目录执行 `pnpm dev`。默认在本机的
`9305` 端口预览。需要同一局域网内的手机访问时，使用
`pnpm dev --host`，打开终端显示的网络地址。

在浏览器预览时，平台显示 Web。调整窗口大小，确认视口尺寸同步变化。切换语言并刷新，页面应保留上次选择。

## 从首页开始

- `src/router/routes.ts` 将 `/` 重定向到 `/demo`，通过
  `src/modules/demo/index.ts` 加载 `views/DemoPage.vue`。
- 页面用 `Capacitor.getPlatform()` 和 `Capacitor.isNativePlatform()`
  识别运行环境。视口尺寸由页面自己维护。中英文文案分别放在模块的
  `locales/zh-CN.ts` 和 `locales/en-US.ts`，由 `src/locales/index.ts` 自动加载。
- 替换首页时，让 `/` 直接加载业务首页，移除 `loadDemoPage` 导入和 `/demo`
  路由，再删除
  `src/modules/demo/`。保留兜底路由，确认访问旧地址后可以返回新首页。

## 接口和语言

接入后端时，在应用的 `.env.local` 中设置
`VITE_API_BASE_URL=https://api.example.com/v1`，然后重启开发服务或重新构建并同步。未设置时兼容旧的
`VITE_API_BASE`。

- Web 预览可使用同源路径。原生 WebView 的本地站点用于加载应用资源，业务接口需要完整的 HTTP(S) 地址。直接传完整地址可跳过前缀。
- `src/api/request.ts`
  默认使用当前界面语言，调用方可覆盖请求头。登录凭证和 401 处理由业务决定。HTTP 错误可读取
  `error.status`。

## 移动端工作流

原生插件按需安装。例如需要相机时，在应用目录执行
`pnpm add @capacitor/camera@7`，按目标平台配置权限，再执行 `pnpm exec cap sync`
同步到已添加的平台。

```bash
# iOS
pnpm ios:add
pnpm ios:build
pnpm ios:open

# Android
pnpm android:add
pnpm android:build
pnpm android:open
```

常用一键命令：

```bash
pnpm ios
pnpm android
```

首次添加平台后，`pnpm ios:build` 或 `pnpm android:build` 将 Web 资源构建到
`.output` 并同步到对应的原生工程。用 Xcode 或 Android
Studio 编译运行。确认首页显示 iOS 或 Android，运行方式为原生 WebView。旋转设备，检查横竖屏下的安全区域和视口尺寸。

## 可选 UI

默认使用 Vue Router 和 `RouterView`。需要 Ionic Vue 组件时可接入
`@vup/ui-mobile`。如果选用 `VMRouterOutlet`，在应用内安装 `@ionic/vue-router@8`
并切换路由工厂。

## 代码质量

```bash
pnpm test
pnpm type-check
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check
pnpm build
```

## 相关文档

- [Capacitor](https://capacitorjs.com/)
- [Ionic Vue](https://ionicframework.com/docs/vue/overview)
- [Vue 3](https://vuejs.org/)
- [Vue i18n](https://vue-i18n.intlify.dev/)
- 需要模拟请求时，在工作区根目录执行 `vup example add mock` 查看 MSW 示例。

## 平台要求

- **iOS**：macOS + Xcode，默认的 `pnpm ios:add` 流程还需要 CocoaPods。
- **Android**：Android Studio + SDK + Java

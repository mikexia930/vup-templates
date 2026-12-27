# PWA 示例

在工作区根目录运行 `vup package add pwa`，选择 `@vup/pwa`。已有该包时跳过。运行
`vup example add pwa`，选择 `example-pwa`，然后运行 `pnpm install`。

进入示例目录（这里是 `examples/pwa`）。`pnpm dev` 默认不注册 Service
Worker，验证离线和更新请用生产构建。

```bash
pnpm build
pnpm preview --port 9392
```

1. 在新浏览器配置中访问 `http://localhost:9392`。首次安装后看到 “Ready to use
   offline”。检查 `manifest.webmanifest`、`public/pwa/` 对应的三个图标和 `sw.js`
   均可访问。
2. 在浏览器开发者工具中断网，刷新页面应能看到介绍页。默认只预缓存静态资源，业务接口仍需网络。
3. 恢复联网，修改页面文字后在另一终端重新构建。在 Application → Service
   Workers 中点击 Update。出现 “New version
   available” 后点击更新按钮，页面应自动刷新并显示新文字。

还可在两个新浏览器配置中分别验证更新。首次安装后不刷新，重新构建并检查更新，点击按钮应进入新版。另一次先刷新使页面受控，出现更新提示后保持原页面打开，在第二个标签页打开同一地址，也应出现提示。点击一次即可切换到新版。

`vite.config.js` 按包名加载预设，支持自定义包目录。`src/App.vue`
在根组件中注册一次并显示提示。即使只使用状态查询助手，也要在客户端入口显式调用一次
`registerVupPwa()`。应用需直接声明
`workbox-window`，以便官方虚拟模块在 pnpm 工作区解析它。部署时使用 HTTPS。

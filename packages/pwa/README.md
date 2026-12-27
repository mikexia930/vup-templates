# @vup/pwa

为 Vite 应用按需开启 PWA。默认预缓存构建出的 HTML、脚本、样式、图标和字体，不缓存业务接口。下面以站点根路径部署为例。

在工作区根目录执行。将 `web` 换成应用包名，已有该功能包时跳过第一条命令。

```bash
vup package add pwa --template @vup/pwa
pnpm --filter web add "@vup/pwa@workspace:*" "workbox-window@^7.4.0"
pnpm install
```

官方虚拟模块从应用解析
`workbox-window`，因此将它声明在使用方。将 192×192、512×512 和可遮罩的 512×512
PNG 放到应用的 `public/pwa/`，依次命名为
`icon-192.png`、`icon-512.png`、`icon-512-maskable.png`。

## 配置和注册

把下面的插件调用加到已有 Vite 配置的 `plugins` 数组，保留 Vue 等现有插件。

```js
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { createVupPwaPlugin } from '@vup/pwa';

export default defineConfig({
  plugins: [vue(), createVupPwaPlugin({ appName: 'Web', shortName: 'Web' })],
});
```

使用 `@vup/pwa/runtime` 中的任何助手，都要在客户端入口显式调用一次
`registerVupPwa()`。即使只导入
`getVupPwaState`，插件也可能跳过自动注册脚本。无需另行注册或调用
`location.reload()`。预设依赖 Web App Manifest，设置 `overrides.manifest: false`
会在加载配置时报错。

```ts
import { activateWaitingVupPwa, registerVupPwa } from '@vup/pwa/runtime';

void registerVupPwa({
  onOfflineReady() {
    console.info('Ready to use offline');
  },
  onNeedRefresh(registration) {
    if (window.confirm('New version available. Reload now?')) {
      void activateWaitingVupPwa(registration);
    }
  },
  onRegisterError(error) {
    console.error(error);
  },
});
```

## 验证

开发环境默认关闭。运行应用的
`pnpm build`，通过 HTTPS 或 localhost 预览产物。检查
`manifest.webmanifest`、图标和
`sw.js`，首次安装成功后断网刷新。恢复网络，更新页面并重新构建，在浏览器 Application 面板检查更新，确认提示后应加载新版。

已有 `@vup/pwa` 时，可依次运行 `vup example add pwa --template example-pwa` 和
`pnpm install`。示例展示页面提示和更新按钮。

## 既有接入

- 运行时的 `swUrl` 和 `scope` 改由 Vite 插件的 `swFilename` 和 `scope`
  配置。`swFilename`
  只接受文件名，不能直接替换任意自定义 URL。子路径部署时同步设置 Vite 的 `base`
  并检查清单图标路径。用 `lang` 设置语言，`overrides` 透传高级选项。
- 使用 `await getVupPwaState()`
  查询当前页面的真实注册状态。已注册的 Worker 可能尚未接管页面。`immediate`
  控制是否立即注册，主动检查更新请用 `updateVupPwa(registration)`。
- 参考
  [Vite PWA 注册策略](https://vite-pwa-org.netlify.app/guide/register-service-worker.html)
  和 [更新提示](https://vite-pwa-org.netlify.app/guide/prompt-for-update.html)。

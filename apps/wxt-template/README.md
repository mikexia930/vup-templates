# WXT 浏览器扩展模板

基于 WXT、Vue 3、TypeScript 和 Tailwind CSS。

## 快速开始

在工作区根目录运行 `pnpm install`，然后进入扩展应用目录。

```bash
pnpm dev          # Chrome
pnpm dev:firefox  # Firefox
pnpm test         # 本地存储测试
```

弹窗开关和设置页分别保存到 `featureEnabled` 和
`settings`。它们只演示本地存储，不会发送通知或修改扩展图标。保存后重新打开页面检查结果。重置成功会立即保存默认值，写入失败时保留当前选择。

安装后扩展会替换新标签页，并在 `https://example.com/*`
运行内容脚本并输出一条控制台日志。建议用独立的浏览器配置测试。

## 目录结构

```txt
<应用目录>/
├── src/
│   ├── common/
│   │   └── extension-state.ts        # 跨 entrypoint 共享的 browser.storage 封装
│   └── entrypoints/
│   │   ├── background.ts             # Chrome MV3 service worker / Firefox MV2 后台脚本
│   │   ├── content.ts                # 内容脚本示例
│   │   ├── popup/                    # 扩展弹窗
│   │   ├── options/                  # 设置页
│   │   └── newtab/                   # 新标签页展示页
│   │       └── modules/demo/         # 只属于 newtab 的展示模块
├── public/icon/
├── wxt.config.ts                     # 扩展权限与 WXT 配置
└── README.md
```

## 入口说明

- `popup`：点击扩展图标打开，生命周期短，适合快速操作
- `options`：扩展设置页，展示 `browser.storage.local`
- `newtab`：完整 Vue 页面，用于展示模板能力
- `background`：Chrome MV3 service worker / Firefox
  MV2 后台脚本，适合后台监听和消息中转
- `content`：注入到匹配网页的脚本，默认仅匹配 `https://example.com/*`

## 高内聚边界

- 跨多个 entrypoint 共享的能力放到 `src/common/`
- 只服务 newtab 展示页的内容放到 `src/entrypoints/newtab/`
- newtab 展示模块内部的数据留在组件内，不为了演示 props 强行外提
- popup/options 自己的局部状态不放到全局 common

## 构建与加载

- Chrome 使用 `pnpm build`，在 `chrome://extensions/`
  开启开发者模式，加载已解压的 `.output/chrome-mv3/`。
- Firefox 使用 `pnpm build:firefox`，在 `about:debugging#/runtime/this-firefox`
  临时加载 `.output/firefox-mv2/manifest.json`。
- 分别用 `pnpm zip` 和 `pnpm zip:firefox` 打包。

默认只声明 `storage`
权限。新增能力时，分别核对 API 所需权限和内容脚本的匹配范围。

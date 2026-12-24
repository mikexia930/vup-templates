# Electron 桌面应用模板

基于 Electron Forge + Vue 3 + TypeScript +
Vite 的桌面应用模板，面向跨平台桌面应用开发、打包与分发。

## 技术定位

- **主语是 Electron**：模板重点展示主进程、preload、安全桥接、渲染进程和打包工作流。
- **渲染进程按 Vue 模板分层**：业务代码放在 `src/renderer/modules/<name>/`。
- **Hash 路由**：桌面文件协议和打包环境下使用 `createWebHashHistory`。
- **i18n 自动聚合**：根语言包使用 `zh-CN` / `en-US`，自动扫描
  `modules/*/locales`。
- **接口类型跟 API 走**：请求 / 响应类型放到模块 `api/types.ts`；模块 `types/`
  只放多处共享的运行时类型。
- **样式优先走模板基座**：渲染进程 demo 使用 Tailwind CSS 和
  `_shared/assets/styles/theme`
  语义色，只有 Tailwind 覆盖不了的场景才补少量原生 CSS。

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

## 目录结构

```txt
src/
├── main.ts                       # Electron 主进程入口
├── preload.ts                    # 安全桥接
└── renderer/
    ├── api/
    │   ├── request.ts            # 应用侧请求适配层
    │   └── types.ts
    ├── locales/
    │   ├── common/
    │   │   ├── zh-CN.ts
    │   │   └── en-US.ts
    │   ├── zh-CN.ts              # common + 自动聚合 modules/*
    │   └── en-US.ts
    ├── modules/
    │   └── demo/
    │       ├── api/              # 接口函数与响应类型
    │       ├── components/
    │       ├── locales/
    │       ├── stores/
    │       ├── types/            # 模块级共享类型
    │       └── views/
    ├── router/
    ├── views/
    ├── App.vue
    └── main.ts
```

## Electron 约定

- 主进程只处理窗口、生命周期、原生能力和 IPC handler。
- preload 只通过 `contextBridge` 暴露有限 API。
- 渲染进程不要直接 `require('electron')` 或访问 Node 能力。
- 需要原生能力时，先在主进程注册 IPC，再从 preload 暴露语义化方法。
- 开发 demo 可以使用本地数据或 preload bridge，不默认依赖外部后端。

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

## Demo 说明

当前 demo 展示：

- Electron Forge 开发、打包、安装包制作流程
- 主进程 / preload / renderer 边界
- `contextBridge` 读取运行时信息
- Pinia 状态演示
- 模块化 i18n 自动聚合
- Electron 渲染进程目录结构
- Tailwind CSS + 共享 theme token 的渲染进程样式组织

## 相关文档

- [Electron](https://www.electronjs.org/)
- [Electron Forge](https://www.electronforge.io/)
- [Vue 3](https://vuejs.org/)
- [Vite](https://vite.dev/)
- [Vue Router](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue i18n](https://vue-i18n.intlify.dev/)
- [@vup/http](../../packages/http/README.md)
- [@vup/ui](../../packages/ui/README.md)

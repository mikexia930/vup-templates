# Stack: Electron

- 主进程 `src/main.ts` 管理窗口、生命周期和原生操作。通过 `src/preload.ts`
  暴露具体方法，类型放在
  `src/renderer/types/electron.ts`。页面不直接调用 Node 或 IPC。
- 渲染进程以 `src/renderer/` 为根目录。业务放在 `modules/<name>/`，从 `index.ts`
  导出页面入口，在 `router/routes.ts` 注册 Hash 路由。
- 普通请求复用 `src/renderer/api/request.ts`。打包后页面使用
  `file://`，接口需要完整的 HTTP(S) 地址。
- 修改桌面功能时检查开发窗口和打包应用，覆盖正常操作与失败反馈。涉及安装包或更新配置时先明确目标平台。

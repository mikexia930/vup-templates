# Qiankun 基座

在应用目录运行 `pnpm dev`，默认端口为
`9307`。未设置子应用入口时，基座独立运行，不会请求本地示例。

## 联调子应用

已有子应用可直接使用它的入口。需要参考实现时，在工作区根目录运行：

```bash
vup example add qiankun
pnpm install
pnpm --dir examples/qiankun dev
```

在基座应用目录的 `.env.local` 中填入实际地址，重启基座：

```dotenv
VITE_QIANKUN_CHILD_ENTRY=http://localhost:9393
```

- `/auto/` 由 `registerMicroApps` 根据路由匹配并挂载。
- `/manual/` 在页面进入时调用 `loadMicroApp`，离开时卸载。
- 切换两页，点击“广播状态”检查子应用的信号值，再从子应用上报交互，确认基座显示最新消息。

接入自己的子应用时，在 `src/micro/config.ts` 核对应用名和路由前缀，在
`src/micro/state.ts`
对齐通信字段。子应用需要实现 qiankun 生命周期，跨域时需允许基座读取资源。

## 验证与构建

`pnpm test` 验证入口配置。运行 `pnpm build` 前设置目标环境的入口，产物输出到
`.output/`。部署时将基座的前端路由回退到 `index.html`。

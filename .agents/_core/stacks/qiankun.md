# Stack: qiankun

- 主应用默认独立运行。配置 `VITE_QIANKUN_CHILD_ENTRY`
  后再挂载子应用，示例按需添加。
- 子应用配置集中管理，不在页面中散写 entry/activeRule。
- 路由 base、资源 public path、跨应用状态改动需要和子应用约定一致。
- UI 和请求层按 Vue 规则处理。
- 新增子应用前确认名称、入口地址、激活路由、容器位置。

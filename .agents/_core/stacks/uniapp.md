# Stack: uni-app

- 本应用独立安装依赖。在应用目录执行
  `pnpm install --ignore-workspace --frozen-lockfile`，保留独立锁文件。
- 页面在 `src/pages/<name>/index.vue`，同步注册到
  `src/pages.json`。业务代码及文案放在 `src/modules/<name>/`。
- 业务请求复用 `src/common/api` 的 `http`，底层使用
  `uni.request`。默认并行，成功时保留响应体。业务码、登录和重复提交策略按项目约定处理。
- 按目标端安装与 `@dcloudio/uni-app` 同版本的适配包，权限按功能声明。运行
  `pnpm test`、`pnpm type-check`，验证目标端的构建和实际交互。

# Stack: uni-app

- 本应用独立安装依赖。在应用目录执行
  `pnpm install --ignore-workspace --frozen-lockfile`，保留独立锁文件。
- 页面在 `src/pages/<name>/index.vue`，同步注册到
  `src/pages.json`。业务代码及文案放在 `src/modules/<name>/`。
- 业务请求复用 `src/common/api` 的 `http`，底层使用
  `uni.request`。默认并行，登录凭证和 401 处理由业务明确指定。
- 使用平台 API 前确认目标端。验证请求时运行
  `pnpm test`，按目标平台验证 H5 和小程序构建及实际交互。

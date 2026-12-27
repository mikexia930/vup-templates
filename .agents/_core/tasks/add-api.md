# 接口、请求与 Mock

从调用方确认请求参数、成功响应和失败处理。对照接口契约和现有实现，缺少影响行为的字段或业务码定义时再询问。

## 实现

- 复用应用已有的请求入口。Vue、Capacitor 和 Electron 默认使用项目内的 fetch 封装，已接入
  `@vup/http` 时沿用它。uni-app 复用 `src/common/api` 导出的 `http`。
- 业务接口和类型跟随所属模块，多个模块共用时再提取。按业务动作命名，例如
  `listUsers`、`updateUser`。组件调用业务接口，避免重复创建客户端。
- Nuxt 请求放在 `src/api/`，服务端路由放在
  `src/server/api/`。Nest 的 Controller、Service 和 DTO 跟随 `src/<module>/`。
- 契约变化时同步调用方、类型、测试和已有 Mock。需要浏览器拦截示例时参考
  `examples/mock` 的 MSW 用法。

## 验证

核对实际请求和返回值，覆盖成功及相关错误分支。涉及页面时，检查空结果、失败提示和重试后的数据。

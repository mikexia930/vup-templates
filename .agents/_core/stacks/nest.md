# Stack: Nest

- 业务模块放 `src/<模块名>/`，在 `AppModule` 或上级模块的 `imports` 中注册。
- Controller 处理 HTTP，Service 处理业务。DTO、实体和守卫按需添加，跨模块通用代码放
  `src/common/`。
- 基础模板可独立启动。接入数据库、缓存或队列前确认选型和端口，沿用已有数据源和迁移工具。
- 环境变量写入 `.env.example`，不提交 `.env`。
- 接口变更运行 `pnpm test` 和 `pnpm test:e2e`。

# Stack: MCP

- 工具在 `src/tools/index.ts`
  用 SDK 注册，复杂实现再拆文件。用 Zod 声明输入输出，错误信息要让调用方知道如何修正。
- stdio 的 stdout 只传协议消息，日志写 stderr。HTTP 默认仅用于本机联调。
- 接入外部服务前确认鉴权、超时和错误处理，密钥不写入代码。
- 用 `pnpm test` 验证工具发现、有效调用、错误输入及多客户端连接。

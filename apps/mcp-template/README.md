# MCP 工具服务

使用 Node.js 22.12+。在工作区根目录安装依赖，进入应用目录运行
`pnpm test`。测试会构建服务，用 SDK 客户端验证 stdio 和 Streamable
HTTP 两种连接方式。

## 连接

默认使用 stdio。运行 `pnpm build` 后，在客户端配置中填入实际绝对路径：

```json
{
  "command": "node",
  "args": ["/path/to/app/.output/server.js"]
}
```

客户端直接启动 Node 进程。stdout 只传协议消息，日志写入 stderr。开发时可用
`pnpm dev` 监听源码改动。

本机 HTTP 联调用 `pnpm dev:remote` 或构建后的 `pnpm start:remote`。端点为
`http://127.0.0.1:9316/mcp`，可通过环境变量 `PORT` 修改端口。设置
`MCP_MODE=http` 也可启用，旧值 `sse`
仍可用。服务按请求处理，无登录和会话状态，仅监听本机。

## 修改工具

在 `src/tools/index.ts` 用 SDK 的 `registerTool`
注册工具，用 Zod 描述输入和输出。示例 `search_public_docs`
在两条本地文档中搜索，传入 `{"query":"VUP"}` 可查看结果。替换示例时同步更新
`test/` 的调用用例。

服务名称和版本来自应用的 `package.json`。单独运行时保留该文件、`.output/`
和生产依赖。

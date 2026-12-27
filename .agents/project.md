# 项目事实

核对 `pnpm-workspace.yaml` 和 `apps/`、`packages/`、`examples/` 下实际存在的
`package.json`。按目录、包名和技术栈补充下表，标明独立安装的应用。移除已删除成员的条目，保留其他项目说明。`.template.config.json`
仅是可选资源清单。

## 已接入的成员

| 目录 | 包名 | 技术栈或用途 | 安装方式 |
| ---- | ---- | ------------ | -------- |

## 常用命令

- 根目录运行 `pnpm install`。主工作区检查用
  `pnpm type-check:all`、`pnpm lint:all` 和 `pnpm format:check:all`，构建用
  `pnpm build:all`。
- 成员的启动和测试命令以其 `package.json` 为准。独立应用在自身目录执行
  `pnpm install --ignore-workspace`，单独检查和构建。

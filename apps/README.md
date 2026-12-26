# VUP 模板维护

本页供模板仓库维护者使用。`vup init` 复制根 README，跳过 `apps/`、`packages/` 和
`examples/`。根 README 和各应用 README 里的链接要能在新项目中直接打开。

## 应用模板

在仓库根目录运行 `pnpm install`，再按目标模板的 README 开发。例如
`pnpm --dir apps/vue-template dev`。uni-app 在自己的目录独立安装和构建。

| 模板                                        | 用途               |
| ------------------------------------------- | ------------------ |
| [vue](./vue-template/README.md)             | Vue 3 单页应用     |
| [nuxt](./nuxt-template/README.md)           | Nuxt 全栈应用      |
| [vitepress](./vitepress-template/README.md) | 双语文档站         |
| [nest](./nest-template/README.md)           | NestJS API 服务    |
| [qiankun](./qiankun-template/README.md)     | 微前端基座         |
| [uniapp](./uniapp-template/README.md)       | H5、小程序与 App   |
| [capacitor](./capacitor-template/README.md) | 跨平台移动应用     |
| [electron](./electron-template/README.md)   | 桌面应用           |
| [wxt](./wxt-template/README.md)             | 浏览器扩展         |
| [cli](./cli-template/README.md)             | Node.js 命令行工具 |
| [component](./component-template/README.md) | Vue 组件库         |
| [package](./package-template/README.md)     | TypeScript 工具库  |
| [mcp](./mcp-template/README.md)             | MCP 工具服务       |

## 可选共享包

[@vup/http](../packages/http/README.md)、[@vup/iconfont](../packages/iconfont/README.md)、[@vup/nest-upload](../packages/nest-upload/README.md)、[@vup/pwa](../packages/pwa/README.md)、[@vup/richeditor](../packages/richeditor/README.md)、[@vup/ui](../packages/ui/README.md)、[@vup/ui-mobile](../packages/ui-mobile/README.md)。

## 专项示例

[example-mock](../examples/mock/README.md)、[example-pwa](../examples/pwa/README.md)、[example-qiankun](../examples/qiankun/README.md)、[example-ui](../examples/ui/README.md)。

## 改动验证

- 先在目标目录按 README 验证，再用自定义名称生成应用，检查首次安装、启动和关键操作。默认应用应能在没有可选共享包和示例的情况下运行。
- 调整工作区时，在仓库根目录运行
  `node --test apps/workspace.test.mjs`。测试包含独立安装 uni-app 和构建 H5、微信、支付宝、App 资源。
- 调整 [AI 协作指令](../.agents/README.md) 后，检查 `vup skill init` 和
  `vup skill add` 生成的入口、任务路径与项目事实。

## 版本管理

`.template.config.json`
列出可添加的资源，不代表用户项目已安装的内容。发版前先提交并检查改动。`pnpm release`
会更新版本和 CHANGELOG，创建本地提交及标签。推送和部署需另行确认。

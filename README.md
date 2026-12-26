# VUP 工作区

VUP 用 pnpm 管理多技术栈项目。应用放在 `apps/`，可选共享包放在
`packages/`，示例放在 `examples/`。每个成员在自己的 `package.json`
里声明依赖和命令。

## 启动项目

建议使用 Node.js 22.12+ 和 pnpm 10。接手已有工作区时，在根目录运行
`pnpm install`，再看目标应用的 README。用 `pnpm list -r --depth -1`
查看主工作区成员。

从零创建项目时，先安装 CLI 并初始化工作区。已在项目目录内可跳过这一步。

```bash
npm install -g vup-cli
vup init my-project
cd my-project
```

例如，添加一个名为 `web` 的 Vue 应用。

```bash
vup app add web  # 选择 vue
pnpm install
pnpm --dir apps/web dev
```

添加或调整依赖后，提交更新的 `pnpm-lock.yaml`，CI 再用
`pnpm install --frozen-lockfile`。独立应用（如 uni-app）在应用目录运行
`pnpm install --ignore-workspace --frozen-lockfile`，单独验证。

## 日常开发

- 先从用户操作确认预期结果，核对受影响的页面、接口和异常反馈。修改行为时先写能复现问题的测试，再实现并验证。
- 在目标目录按需运行 `pnpm test`、`pnpm type-check`、`pnpm lint` 和
  `pnpm format:check`，按影响范围构建并验证实际操作。交接时说明改动、验证结果和未覆盖项。
- 公共版本在 `pnpm-workspace.yaml` 的 `catalog` 维护，使用方按需声明
  `catalog:`。单个应用专用的依赖在应用内维护。共享主题位于
  `_shared/assets/styles/`。
- 部署前核对目标应用、构建产物和环境配置。`deploy/` 提供
  [Docker Compose 示例](./deploy/README.md)。

## 按需添加能力

应用默认不依赖共享包。`vup package add http` 选择 `@vup/http`
后，仅添加包源码。使用方还需声明 `"@vup/http": "workspace:*"`，在根目录运行
`pnpm install`，再按包内 README 接入。

`vup example add mock` 可以添加独立的 MSW 示例。添加其他示例时，先确认其
`workspace:*` 依赖已在项目中。

## AI 协作

在根目录依次运行 `vup skill init` 和
`vup skill add`，选择使用的 AI 工具。首次协作时，AI 根据实际目录和依赖清单补充
`.agents/project.md`。长期决策及原因按需记录在 `MEMORY.md`。

模板维护者可在 VUP 模板仓库的 `apps/README.md`
查看资源索引。该文件不会复制到新项目。

[MIT 许可证](./LICENSE)

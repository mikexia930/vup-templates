# Task: Add App / Package / Example

## 何时使用

用户要初始化项目、添加应用、添加共享包、添加示例工程时使用。

## 先读

- `.agents/_core/rules/filesystem.md`
- 需要判断平台差异时，再读对应 `.agents/_core/stacks/<stack>.md`

## 操作

- 新项目用 `vup init <项目名>`，进入项目根目录后再添加资源。
- 应用用 `vup app add <目录名>`，示例用 `vup example add <目录名>`。
- 共享包用 `vup package add <目录名>`。例如运行 `vup package add http` 后选择
  `@vup/http`。保留包名，由使用方声明依赖。
- 确认模板选择，不手工复制模板目录。根据实际结果更新 `.agents/project.md`。

## 验证

- 普通资源在根目录运行 `pnpm install`，用 `pnpm list -r --depth -1`
  确认成员。核对示例引用的内部包是否齐全。
- 独立应用应被工作区排除。在应用目录运行
  `pnpm install --ignore-workspace --frozen-lockfile`。更换模板时检查旧排除项。
- 运行目标的检查和构建脚本。uni-app 运行 `pnpm type-check` 和目标平台构建，例如
  `pnpm build:h5`。

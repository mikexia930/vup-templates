# Project Facts

本文件记录当前 vup 项目的事实。AI 开始任务前先读这里，再查实际文件确认。

## Apps

<!-- 示例：
- `apps/admin`: vue
- `apps/api`: nest
-->

## Packages

<!-- 示例：
- `packages/http`: @vup/http
- `packages/ui`: @vup/ui
-->

## Examples

<!-- 示例：
- `examples/mock`: mock 接入示例
-->

## Commands

- 在根目录运行 `pnpm install` 安装主工作区依赖。
- 工作区检查用 `pnpm type-check:all`、`pnpm lint:all` 和
  `pnpm format:check:all`，构建用 `pnpm build:all`。
- 成员范围和公共版本见 `pnpm-workspace.yaml`。

## Module Style

- Architecture: module-first
- Frontend modules: `src/modules/<module>/`
- uni-app pages: `src/pages/<page>/index.vue` as thin entries, business in
  `src/modules/<module>/`
- Nest modules: `src/<module>/`, not `src/modules/<module>/`

## Reference Style

- Follow existing modules in this project first.
- If this project intentionally follows a reference implementation, record its
  path/name here.

## Notes

- 如果本文件与实际目录不一致，以实际目录和 `package.json`
  为准，并在本文件补充事实。
- `workspaceIsolate: true` 的应用在应用目录运行
  `pnpm install --ignore-workspace`，单独构建。

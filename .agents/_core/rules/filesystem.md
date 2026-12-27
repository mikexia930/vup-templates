# Filesystem Rules

## 不要手工改语义内容

- `.template.config.json`
- 根 `eslint.config.js`
- 根 `postcss.config.js`
- 锁文件由 pnpm 生成，随依赖变更一并检查。

## 依赖与工作区

- 以 `pnpm-workspace.yaml` 的 `packages` 确认成员范围。调整 `catalog`
  时保留无关配置。
- 共同升级的依赖用 `catalog:`，单个应用专用依赖直接写版本。内部包用
  `workspace:*`，组件的 `peerDependencies` 保留兼容范围。
- 新增资源前核对需要的 Catalog 条目和版本要求。发生冲突时说明影响，确认后再调整，不自动替换项目版本。
- `workspaceIsolate: true` 的应用独立维护依赖和锁文件，不引用根 Catalog。

## 文件落点

- 应用代码放 `apps/<app>/`。
- 共享能力放 `packages/<package>/`。
- 示例工程放 `examples/<example>/`。
- 非 JS 扩展项目放 `extends/<name>/`，不进入 pnpm workspace。
- 业务模块默认放 `src/modules/<name>/`，除非对应 stack 说明不同。

## 高风险改动

执行前必须说明影响并等用户确认：

- 删除文件或目录
- 改 workspace 范围
- 改部署配置
- 新增外部技术栈
- 大规模移动目录

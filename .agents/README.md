# VUP 协作指令

在工作区根目录运行 `vup skill init`，再运行 `vup skill add` 选择 AI 工具。

- `vup skill init` 复制 `.agents/`
  下的项目事实和规则。CLI 不会扫描已有应用。首次协作时由 AI 核对实际成员，补充
  [项目事实](./project.md)。
- `vup skill add` 从模板的 `ai.md` 生成根目录的 `AGENTS.md` 或
  `CLAUDE.md`。入口模板本身不随初始化复制。
- `vup skill update` 更新 `_core/`
  下的内置规则，保留项目事实和根目录入口。需要刷新入口时，先比较本地改动，再运行
  `vup skill add`。

维护指令时，入口只保留加载顺序、任务路由和协作边界。通用规则放
`_core/rules/`，独立任务放 `_core/tasks/`，仅在平台有特殊约定时添加
`_core/stacks/` 说明。项目长期决策由项目自行记录，模板不预建 `MEMORY.md`。

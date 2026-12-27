# VUP 协作指令

在工作区根目录运行 `vup skill init`，再按使用的工具选择一条命令。

| 工具   | 命令                           | 生成文件                     |
| ------ | ------------------------------ | ---------------------------- |
| OpenAI | `vup skill add --model openai` | `AGENTS.md`                  |
| Claude | `vup skill add --model claude` | `CLAUDE.md`                  |
| Cursor | `vup skill add --model cursor` | `AGENTS.md`、`.cursorignore` |

交互式终端可运行 `vup skill add` 手动选择。旧版 CLI 若不支持 `--model` 或
`--template`，请用交互方式选择工具或模板。

入口来自模板缓存中的
`ai.md`。首次协作时，AI 核对实际目录和依赖，补充[项目事实](./project.md)。长期决策按需写入根目录
`MEMORY.md`。

## 更新已有指令

先提交或备份项目指令，运行 `vup skill add --help`。若缺少
`--model`，请先升级 CLI。旧版 `skill update` 可能覆盖
`project.md`，全量更新还可能移除自定义 skills。

1. 要获取远程新版，先运行 `vup template update` 刷新模板缓存。
2. 运行 `vup skill update`，按提示选择更新方式。只更新
   `_core/`，全量替换会移除其中额外的文件。项目事实、根目录入口和 `MEMORY.md`
   保留。
3. 如果入口仍引用旧规则或已移除的包，先比较项目自定义内容，再重新运行对应的
   `vup skill add` 命令。已有文件逐个确认，回车保留原文件。

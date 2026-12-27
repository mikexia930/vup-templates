# 初始化或添加资源

新项目先运行
`vup init <项目名>`，进入项目根目录。已有 VUP 工作区直接添加资源。按需用
`vup app list`、`vup package list` 或 `vup example list` 查模板名。

## 选择资源

根据用户选定的技术栈或功能选择模板，选择不明确时先确认。AI 和脚本显式传
`--template`。下面是独立示例，只执行需要的命令。

- 应用：`vup app add web --template vue`
- 功能包：`vup package add http --template @vup/http`
- 示例：`vup example add mock --template example-mock`

`add` 后是目录名。交互式终端可省略
`--template`。目标已存在时默认取消，只有用户明确同意替换整个目录时才可使用
`--force`。已存在的同名包直接复用。

## 接入和验证

- 先核对 `.agents/_core/rules/filesystem.md`
  中的工作区和 Catalog 约定。功能包保留包名，使用方声明 `workspace:*`
  依赖并按包的 README 接入。示例需要的内部包先补齐。
- 普通成员在根目录执行 `pnpm install`，用 `pnpm list -r --depth -1`
  核对成员。独立应用在自身目录运行
  `pnpm install --ignore-workspace --frozen-lockfile`，更换模板后检查排除项。
- 按目标脚本测试和构建。已初始化协作指令时，按实际结果更新
  `.agents/project.md`。

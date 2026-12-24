# UI 示例

通过 `vup example add ui` 获取示例。工作区需要先添加
`@vup/ui`、`@vup/richeditor` 和 `@vup/iconfont`。在根目录执行
`pnpm install`，然后进入示例目录运行 `pnpm dev`，访问 `http://localhost:9399`。

- 入口单独加载 `@vup/ui/styles`，页面从 `@vup/ui/components` 导入用到的组件。
- `/iconfont` 展示图标。`/ui/richeditor` 展示富文本编辑器。
- `/ui/fileManager` 从 `@vup/ui/file-manager`
  引入文件选择器。本地文件仅用于浏览器演示，刷新即重置。

## 文件选择验收

1. 选择一个文件，再次点击应取消选择。连续选择两个文件，只保留最后一个。
2. 搜索本页文件并翻页。搜索词应清空，已选文件应保留。
3. 确认后重新打开弹窗，改选再取消，页面应保留上次确认的结果。
4. 上传一个文本文件，再删除它。列表和分页应随之更新。

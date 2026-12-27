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

## 图标和富文本验收

- `/iconfont` 使用入口全局注册的
  `VIconFont`，应显示蓝色的 24px 水滴。替换图标时，将 Font
  class 的 CSS 和对应字体一起替换到图标包的 `src/assets/`，按新 CSS 更新 `icon`
  名称。
- 打开 `/ui/richeditor`，依次点击 Load article、Switch
  article、Clear，编辑区和下方 HTML 应一起变化，清空后下方应为空。
- 输入 20 个字符，保持光标在末尾，用鼠标点击 Load
  article 换成较短的内容。直接键入应能在新文末尾继续编辑。点击 Clear 后直接键入也应可用，控制台无选区错误。
- 输入 `ac`，将光标移到中间输入 `b`，下方应显示
  `<p>abc</p>`。返回再进入，应只有一个编辑器和工具栏，控制台无报错。

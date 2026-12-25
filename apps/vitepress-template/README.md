# VitePress 文档站

在工作区根目录安装依赖，进入文档应用目录运行 `pnpm dev`。默认端口为 `9302`。

- 站点名称默认取自 `package.json` 的 `name`。在 `.vitepress/config.mts`
  设置标题、导航、侧边栏和本地搜索。
- 中文页面放在 `src/`，英文页面放在
  `src/en/`。同一篇文档使用相同的相对路径和标题锚点（如
  `{#quick-start}`），方便切换语言时定位到原章节。首页和快速开始分别见
  `index.md` 和 `docs.md`。
- 静态资源放在 `src/public/`。默认主题在 `.vitepress/theme/styles.scss`
  引用工作区共享颜色。

`pnpm test` 会构建站点并检查双语页面。运行 `pnpm preview` 预览
`.output/`，切换语言并搜索两个版本的文档。

# Stack: VitePress

- Markdown 页面放在 `src/` 和
  `src/en/`，同一篇文档保持相同的相对路径和章节锚点。静态资源放在
  `src/public/`。
- 在 `.vitepress/config.mts` 同步维护两种语言的导航和侧边栏。本地搜索在站点级
  `themeConfig.search` 启用，翻译放在 `options.locales`。
- 文档示例要能直接运行。改动后运行 `pnpm test`，涉及导航或搜索时再用
  `pnpm preview` 验证。

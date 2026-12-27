# 快速开始 {#quick-start}

在工作区根目录运行 `pnpm install`，然后进入文档应用目录。

## 本地预览 {#preview}

运行 `pnpm dev`，打开终端显示的地址。编辑
`src/docs.md`，保存后即可在浏览器看到变化。

## 新增页面 {#add-page}

创建 `src/guide.md`，并在 `src/en/guide.md`
编写英文版。两种语言使用相同的文件名，切换语言时就能打开对应页面。

在 `.vitepress/config.mts` 的两组导航或侧边栏中分别添加 `/guide` 和
`/en/guide`。本地搜索会自动索引页面内容。

## 构建站点 {#build}

```bash
pnpm build
pnpm preview
```

检查两种语言的页面和链接。静态文件位于 `.output/`。

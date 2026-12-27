# @vup/ui

Vue 3.5 及以上的 Vue 3 应用可按需使用桌面组件。`VButton` 对应
`ElButton`，属性、事件和插槽沿用
[Element Plus](https://element-plus.org/)。完整别名见包内 `src/components.ts`。

在工作区根目录执行。将 `web` 换成应用包名，已有该功能包时跳过第一条命令。

```bash
vup package add ui --template @vup/ui
pnpm --filter web add "@vup/ui@workspace:*"
pnpm install
```

## 显示一个按钮

在应用入口导入一次 `import '@vup/ui/styles'`，加载 Element
Plus 全量样式和工作区主题。页面从组件入口导入按钮。

```vue
<script setup lang="ts">
import { VButton } from '@vup/ui/components';
</script>

<template>
  <VButton type="primary">Save</VButton>
</template>
```

启动应用后应看到带主题色的按钮。若只有文字或原生按钮样式，检查样式入口。`@vup/ui/components`
只导出组件。已有按需样式方案时可以沿用，应用直接导入上游样式时需声明
`element-plus`。

## 其他入口

- 从 `@vup/ui` 导入 `VMessage`、`VMessageBox`、`VLoading` 或 `VNotification`
  会加载完整样式。全局注册仍可用 `import VUI from '@vup/ui'`，在挂载前调用
  `app.use(VUI)`。
- 从 `@vup/ui/file-manager` 导入 `VFileList`、`VFileModal` 和类型
  `IFileSelectItem`。组件依赖 Tailwind 布局和 Element
  Plus 样式。由应用处理上传、删除和翻页。
- `VFileList` 搜索当前页。`select` 返回选择列表，`deselect` 返回移除的文件，超过
  `limit` 时替换最早选择的文件。仅在 `VFileModal` 触发 `selected`
  后写回结果，取消时保留原选择。可在 `example-ui` 的 `/ui/fileManager` 验证。

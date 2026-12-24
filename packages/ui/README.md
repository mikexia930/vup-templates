# @vup/ui

基于 Element Plus 的桌面端组件库，适用于 Vue 3.5 及以上的 Vue 3 项目。

`V*` 是 Element Plus 的组件别名，属性、事件和插槽沿用上游约定。

## 安装

```bash
vup package add ui  # 选择 @vup/ui
pnpm --filter web add "@vup/ui@workspace:*"  # web 为使用方示例
```

## 按需使用

```vue
<script setup lang="ts">
import { VButton } from '@vup/ui/components';
</script>

<template>
  <VButton type="primary">Primary</VButton>
</template>
```

`@vup/ui/components`
仅导出组件，不注册插件或引入样式。应用可以选择以下方式之一。

- 使用完整样式时，在应用入口导入一次 `import '@vup/ui/styles'`。它加载 Element
  Plus 全量 CSS 和工作区 `_shared` 主题。
- 已有按需样式方案时，沿用应用配置。若直接导入
  `element-plus/es/components/button/style/css` 等上游样式，应用需自行声明
  `element-plus` 依赖。

## 兼容已有项目的全局注册

根入口 `@vup/ui` 仍加载完整样式，`app.use(VUI)`
会注册所有别名和文件管理组件。仅从根入口具名导入也会加载全量 CSS。

```ts
import VUI from '@vup/ui';

app.use(VUI);
```

## 方法型 API

```ts
import { VMessage, VMessageBox, VNotification, VLoading } from '@vup/ui';

VMessage.success('ok');
VNotification({ title: '提示', message: '内容' });
```

## 可用组件

### 基础组件

| VUP 组件  | Element Plus |
| --------- | ------------ |
| `VButton` | `ElButton`   |
| `VIcon`   | `ElIcon`     |
| `VLink`   | `ElLink`     |
| `VText`   | `ElText`     |

### 表单组件

| VUP 组件         | Element Plus      |
| ---------------- | ----------------- |
| `VInput`         | `ElInput`         |
| `VInputNumber`   | `ElInputNumber`   |
| `VSelect`        | `ElSelect`        |
| `VOption`        | `ElOption`        |
| `VCheckbox`      | `ElCheckbox`      |
| `VCheckboxGroup` | `ElCheckboxGroup` |
| `VRadio`         | `ElRadio`         |
| `VRadioGroup`    | `ElRadioGroup`    |
| `VSwitch`        | `ElSwitch`        |
| `VDatePicker`    | `ElDatePicker`    |
| `VTimePicker`    | `ElTimePicker`    |
| `VUpload`        | `ElUpload`        |
| `VForm`          | `ElForm`          |
| `VFormItem`      | `ElFormItem`      |
| `VCascader`      | `ElCascader`      |
| `VColorPicker`   | `ElColorPicker`   |
| `VRate`          | `ElRate`          |
| `VSlider`        | `ElSlider`        |
| `VTransfer`      | `ElTransfer`      |

### 数据展示

| VUP 组件            | Element Plus         |
| ------------------- | -------------------- |
| `VTable`            | `ElTable`            |
| `VTableColumn`      | `ElTableColumn`      |
| `VTag`              | `ElTag`              |
| `VTree`             | `ElTree`             |
| `VPagination`       | `ElPagination`       |
| `VBadge`            | `ElBadge`            |
| `VAvatar`           | `ElAvatar`           |
| `VCard`             | `ElCard`             |
| `VCarousel`         | `ElCarousel`         |
| `VCarouselItem`     | `ElCarouselItem`     |
| `VCollapse`         | `ElCollapse`         |
| `VCollapseItem`     | `ElCollapseItem`     |
| `VDescriptions`     | `ElDescriptions`     |
| `VDescriptionsItem` | `ElDescriptionsItem` |
| `VEmpty`            | `ElEmpty`            |
| `VImage`            | `ElImage`            |
| `VProgress`         | `ElProgress`         |
| `VResult`           | `ElResult`           |
| `VSkeleton`         | `ElSkeleton`         |
| `VSkeletonItem`     | `ElSkeletonItem`     |
| `VTimeline`         | `ElTimeline`         |
| `VTimelineItem`     | `ElTimelineItem`     |

### 反馈组件

| VUP 组件        | Element Plus     |
| --------------- | ---------------- |
| `VDialog`       | `ElDialog`       |
| `VDrawer`       | `ElDrawer`       |
| `VPopconfirm`   | `ElPopconfirm`   |
| `VPopover`      | `ElPopover`      |
| `VTooltip`      | `ElTooltip`      |
| `VAlert`        | `ElAlert`        |
| `VMessage`      | `ElMessage`      |
| `VMessageBox`   | `ElMessageBox`   |
| `VNotification` | `ElNotification` |
| `VLoading`      | `ElLoading`      |

### 导航组件

| VUP 组件          | Element Plus       |
| ----------------- | ------------------ |
| `VMenu`           | `ElMenu`           |
| `VMenuItem`       | `ElMenuItem`       |
| `VSubMenu`        | `ElSubMenu`        |
| `VTabs`           | `ElTabs`           |
| `VTabPane`        | `ElTabPane`        |
| `VBreadcrumb`     | `ElBreadcrumb`     |
| `VBreadcrumbItem` | `ElBreadcrumbItem` |
| `VDropdown`       | `ElDropdown`       |
| `VDropdownMenu`   | `ElDropdownMenu`   |
| `VDropdownItem`   | `ElDropdownItem`   |
| `VSteps`          | `ElSteps`          |
| `VStep`           | `ElStep`           |

### 布局组件

| VUP 组件     | Element Plus  |
| ------------ | ------------- |
| `VContainer` | `ElContainer` |
| `VHeader`    | `ElHeader`    |
| `VAside`     | `ElAside`     |
| `VMain`      | `ElMain`      |
| `VFooter`    | `ElFooter`    |
| `VRow`       | `ElRow`       |
| `VCol`       | `ElCol`       |
| `VSpace`     | `ElSpace`     |
| `VDivider`   | `ElDivider`   |

### 可选文件管理

```ts
import {
  VFileList,
  VFileModal,
  EFileType,
  FileTypeSuffixes,
} from '@vup/ui/file-manager';
import type { IFileSelectItem, VFileProps } from '@vup/ui/file-manager';
```

组件使用项目的 Tailwind 布局和 Element Plus 样式。旧的根入口导出仍可用。

- `VFileList` 在本页按原文件名搜索。点击选择触发 `select`
  并传出选择列表，再次点击触发 `deselect` 并传出移除的文件。超过 `limit`
  时替换最早选择的文件。
- `VFileModal` 确认时通过 `selected`
  返回结果。只在确认后写回父级选择，可让取消操作丢弃草稿。
- 上传、删除、翻页由调用方处理。参考
  [本地文件示例](../../examples/ui/src/views/ui/fileManager/Index.vue)。

组件别名集中在 `src/components.ts`。全局注册共用这份清单，方法型 API 单独导出。

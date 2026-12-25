# Vue 组件库

在工作区根目录安装依赖，在组件库目录运行 `pnpm dev` 监听构建，或运行 `pnpm test`
构建并验证公开入口。这里不会启动预览页面。

## 在 Vue 应用中使用

先构建组件库，并在使用方声明依赖。下例的 `my-components`
替换为实际包名。应用提供 Vue，样式只需在应用入口引入一次。

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { VInput } from 'my-components';
import 'my-components/style.css';

const value = ref('');
</script>

<template>
  <VInput
    v-model:value="value"
    name="title"
    clearable
    placeholder="请输入标题"
  />
</template>
```

## 扩展

组件实现和公开类型放在 `src/components/`，从 `src/index.ts`
导出。开发时 Vue 版本跟随工作区 Catalog，使用方兼容范围由 `peerDependencies`
声明。

`pnpm build` 输出 ESM、CommonJS、对应类型声明和样式到
`.output/`。默认包为私有，运行 `pnpm pack` 可在本地检查打包内容。

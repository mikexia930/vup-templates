# @vup/richeditor

基于 WangEditor 的富文本编辑器封装。

WangEditor 官网：https://www.wangeditor.com/

## 安装

```bash
vup package add richeditor  # 选择 @vup/richeditor
pnpm --filter web add "@vup/richeditor@workspace:*"  # web 为使用方示例
```

## 使用方式

```vue
<script setup lang="ts">
import { RichEditor } from '@vup/richeditor';
</script>

<template>
  <RichEditor v-model="content" />
</template>
```

## 注意事项

- 可独立使用，宿主提供的 Vue 和 WangEditor 版本需满足 `peerDependencies`。
- 具体 API 与扩展能力请参考 WangEditor 官方文档。

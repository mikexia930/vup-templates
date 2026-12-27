# @vup/richeditor

Vue 3 表单用 `v-model` 读写 HTML 字符串。包内复用
[WangEditor 5 的 Vue 绑定](https://www.wangeditor.com/v5/for-frame.html)，挂载后加载编辑器，离开页面时销毁实例。

在工作区根目录执行。将 `web` 换成应用包名，已有该功能包时跳过第一条命令。

```bash
vup package add richeditor --template @vup/richeditor
pnpm --filter web add "@vup/richeditor@workspace:*"
pnpm install
```

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { RichEditor } from '@vup/richeditor';

const content = ref('<p>Hello</p>');
</script>

<template>
  <RichEditor v-model="content" />
  <button type="button" @click="content = ''">Clear</button>
</template>
```

接口返回或切换文章后，直接给 `content.value`
赋新的 HTML。赋空字符串即可清空。用户编辑时，`update:modelValue`
会更新同一个值，无需额外监听或调用 `setHtml`。

默认工具栏模式为 `default`。需要简化时使用 `mode="simple"`，可用
`:exclude-keys="['group-video']"` 隐藏菜单。处理外部 HTML 时先按业务规则清洗。

使用 pnpm 默认的自动安装 peer 依赖即可。关闭该选项的项目需提供与包内
`peerDependencies` 兼容的 Vue、`@wangeditor/editor` 和
`@wangeditor/editor-for-vue`。可在 UI 示例的 `/ui/richeditor` 验证。

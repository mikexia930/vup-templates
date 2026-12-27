# @vup/ui-mobile

Vue 3 移动应用需要 Ionic Vue 时再接入。`VMButton` 是 `IonButton`
的别名，完整清单见包内 `src/components.ts`。

在工作区根目录执行。将 `web` 换成应用包名，已有该功能包时跳过第一条命令。

```bash
vup package add ui-mobile --template @vup/ui-mobile
pnpm --filter web add "@vup/ui-mobile@workspace:*"
pnpm install
```

## 验证按钮和提示

在应用入口创建 `app` 后、挂载前注册
`IonicVue`。将第二段放到页面中，点击按钮应看到 Hello 提示。

```ts
import { IonicVue } from '@vup/ui-mobile/core';

app.use(IonicVue);
```

```vue
<script setup lang="ts">
import { VMButton } from '@vup/ui-mobile/components';
import { VMToast } from '@vup/ui-mobile/core';
</script>

<template>
  <VMButton @click="VMToast('Hello')">Test</VMButton>
</template>
```

`/core` 加载 Ionic 核心样式，另提供 `VMAlert` 和 `VMLoading`。`/components`
仅导出组件。已有项目可继续从 `@vup/ui-mobile` 默认导入 `VMUI` 并调用
`app.use(VMUI)`，一次注册全部组件和额外样式。两种方式选一种。

## 路由和布局

普通 `RouterView` 继续用 Vue Router。需要 `VMRouterOutlet` 管理页面栈时，先运行
`pnpm --filter web add @ionic/vue-router@8`，再从 `@ionic/vue-router` 导入
`createRouter` 和 `createWebHistory`，避免缺少 `navManager` 或 `viewStacks`。

使用 Ionic 页面时用 `VMPage` 包裹页面，`VMToolbar` 放在 `VMHeader`
内，列表和表单放在 `VMContent` 内。

# @vup/iconfont

用 [Iconfont](https://www.iconfont.cn/) 的 **Font class** 资源和 `VIconFont`
显示图标。组件自动引入 CSS，默认资源含水滴图标 `.icon-shuidi`。

在工作区根目录执行。将 `web` 换成应用包名，已有该功能包时跳过第一条命令。

```bash
vup package add iconfont --template @vup/iconfont
pnpm --filter web add "@vup/iconfont@workspace:*"
pnpm install
```

```vue
<script setup lang="ts">
import { VIconFont } from '@vup/iconfont';
</script>

<template>
  <VIconFont icon="shuidi" :size="24" color="#2563eb" />
</template>
```

`icon` 只填前缀后的名称。`size` 默认 `16px`，数字按像素处理，也可传
`"1.5em"`。`color` 默认继承文字颜色，`customClass` 可追加类名。

多个页面都使用时，可像 UI 示例一样在 `app.mount`
前全局注册同一组件，页面无需局部导入。

```ts
import IconFont from '@vup/iconfont';

app.use(IconFont);
```

## 替换图标

1. 在 Iconfont 项目下载 Font class 资源，用同一批次的 `iconfont.css`
   和它引用的字体文件替换包内 `src/assets/`
   下的对应文件。保留 CSS 中的相对路径。
2. 按新 CSS 更新名称，例如 `.icon-add` 对应 `icon="add"`。默认基础类是
   `.iconfont`，前缀是 `icon`。若导出为 `.brand` 和 `.team-add`，对应
   `fontfamily="brand" prefix="team" icon="add"`。
3. 在 UI 示例的 `/iconfont` 同步改成可用名称，确认图标显示且字体请求无 404。

# @vup/ui-mobile

基于 Ionic Vue 的可选移动端 UI 包。应用需要时通过 `workspace:*` 接入。

- Ionic 基础样式与 `IonicVue` 插件注册（`app.use(VMUI)`）
- `VM*` 组件别名导出（薄封装，映射自 `Ion*`）
- `VMToast` / `VMAlert` / `VMLoading` 等方法型 API

## 按需使用

```ts
import { IonicVue } from '@vup/ui-mobile/core';
import { VMButton } from '@vup/ui-mobile/components';

app.use(IonicVue);
```

`/core` 引入 Ionic 核心 CSS，也提供 `VMToast`、`VMAlert` 和 `VMLoading`。
`/components`
只导出组件，页面按需导入。额外的排版、布局和工具样式由应用选择。若应用直接从
`@ionic/vue` 导入其他样式，请在应用中声明该依赖。

## 兼容已有项目的全局注册

根入口保留全局组件注册和原有的 Ionic 样式。

```ts
import { createApp } from 'vue';
import App from './App.vue';
import VMUI from '@vup/ui-mobile';

const app = createApp(App);
app.use(VMUI);
app.mount('#app');
```

## 常用命令

```bash
pnpm build
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check
```

## 目录结构

```txt
packages/ui-mobile/
├── src/
│   ├── components.ts             # 导出与全局注册共用的 VM 组件别名
│   ├── core.ts                   # Ionic 初始化、核心样式和方法型 API
│   └── index.ts                  # 全局注册与兼容样式
├── package.json
└── README.md
```

## 路由

使用普通 `RouterView` 时沿用 Vue Router。使用 `VMRouterOutlet`
时，在应用目录执行 `pnpm add @ionic/vue-router@8`，并使用 Ionic Router 工厂。

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from '@ionic/vue-router';
import routes from './routes';

export default createRouter({
  history: createWebHistory(),
  routes,
});
```

如果使用普通 `vue-router` 的 `createRouter`，会出现 `navManager/viewStacks`
注入缺失警告。

## 页面层级约定（推荐）

```vue
<VMPage>
  <VMHeader>
    <VMToolbar>
      <VMTitle>Title</VMTitle>
    </VMToolbar>
  </VMHeader>
  <VMContent fullscreen>
    <!-- 业务内容 -->
  </VMContent>
</VMPage>
```

- `VMToolbar` 放在 `VMHeader` / `VMFooter` 内。
- `VMCard`、业务列表、表单等内容放在 `VMContent` 内，不与 `VMHeader` 平级混放。

## 组件命名约定

- `VMButton` -> `IonButton`
- `VMPage` -> `IonPage`
- `VMHeader` / `VMToolbar` / `VMTitle`
- `VMRouterOutlet` -> `IonRouterOutlet`
- `VMContent`
- `VMList` / `VMItem`
- `VMCard` / `VMCardHeader` / `VMCardTitle` / `VMCardContent`
- `VMSegment` / `VMSegmentButton`

## 方法型 API

```ts
import { VMAlert, VMLoading, VMToast } from '@vup/ui-mobile';

await VMToast('保存成功');
await VMAlert({ header: '提示', message: '操作完成', buttons: ['确定'] });
const loading = await VMLoading({ message: '处理中...' });
await loading.dismiss();
```

## 约定

- 业务层优先使用 `VM*`，不直接使用 `Ion*`。
- 缺失组件可先在业务层受控直用，再补齐封装导出。
- 优先保持「薄封装」，避免把业务逻辑耦合进 UI 包。

## 常见问题

- **语言切换按钮放到 Header 右侧看不到？**  
  优先使用独立工具栏或内容区显式操作栏，避免在不稳定插槽上承载关键交互。
- **Card 放在 Header 外面不显示/层级错乱？**  
  确保业务 Card 在 `VMContent` 内，`VMHeader` 只负责导航与标题。

## 文档地址

### 框架与相关技术

- [Vue 3](https://vuejs.org/)
- [Ionic Framework](https://ionicframework.com/)
- [Ionic Vue](https://ionicframework.com/docs/vue/overview)
- [@ionic/vue-router](https://ionicframework.com/docs/vue/navigation)
- [Ionicons](https://ionic.io/ionicons)
- [Capacitor](https://capacitorjs.com/)

### 项目内相关文档

- [根目录 README](../../README.md)
- [capacitor-template README](../../apps/capacitor-template/README.md)
- [@vup/ui 文档](../ui/README.md)

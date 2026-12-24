# Vue SPA 模板

基于 Vue 3 + TypeScript + Vite 的 SPA 模板，默认包含：

- 模块化模板能力演示（`src/modules/demo`）
- 基础请求层（`src/api/request.ts`，默认自包含）
- 可选 UI 封装层（需要时通过 `vup package add ui` 接入）

## 模板定位

- **主语是 Vue SPA 工程结构**，用于后台、Dashboard、企业应用。
- **请求按职责组织**：应用处理通用请求，模块定义业务接口，共享包按需接入。
- **业务代码按模块聚合**：页面、组件、store、api、types、locales 就近放在模块目录。
- **demo 保持轻量但不偷懒**：样式和交互简化，目录和功能划分遵守模板最佳实践。

## 快速开始

```bash
pnpm install
pnpm dev
```

默认访问 `http://localhost:9301`。初始语言在 `src/locales/index.ts`
设置为中文，切换语言后页面和后续请求同步更新。

## 常用命令

```bash
pnpm build
pnpm type-check
pnpm test
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check
```

## 当前目录结构（已同步）

```txt
src/
├── api/
│   ├── request.ts                # 应用侧最小请求适配层
│   └── types.ts
├── locales/                      # 根语言包（全局公共文案）
├── modules/
│   └── demo/
│       ├── api/                  # 模块数据访问与接口契约类型
│       ├── components/           # 模块内展示组件
│       ├── locales/              # 模块文案
│       ├── stores/               # 模块状态
│       ├── types/                # 模块级共享类型
│       └── views/                # 页面入口
├── router/
│   └── routes.ts                 # /demo
├── views/empty/Empty.vue
├── App.vue
└── main.ts                       # 应用入口
```

## 请求层约定

`src/api/request.ts`
基于原生 fetch，默认请求当前站点并解析 JSON。需要接口前缀时，在应用的
`.env.local` 中设置 `VITE_API_BASE_URL=/api`，此时 `request.get('/tasks')` 请求
`/api/tasks`。未设置新变量时仍读取旧的 `VITE_API_BASE`。

- `Accept-Language` 默认跟随当前界面语言，调用方可以覆盖。
- HTTP 错误保留 `error.status`。模板不读写登录凭证，鉴权和 401 处理由项目决定。
- 业务接口函数放 `src/modules/<name>/api`
- 接口请求 / 响应类型跟 `api` 走，例如 `src/modules/<name>/api/types.ts`
- `src/modules/<name>/types` 只放模块内多处共享、且不只属于接口契约的领域类型
- 不在基础请求文件里堆业务细节

### 请求取消

内置 fetch 适配可传 `AbortController` 的 `signal`。项目若已接入
[可选的 @vup/http](../../packages/http/README.md)，搜索等场景可显式设置
`mode: 'takeLatest'` 和固定 `cancelKey`，其他请求默认并行。

## UI 约定

- 需要统一组件封装时，通过 `vup package add ui` 接入 `V*` 组件
- 页面层尽量保持结构清晰，样式轻量
- 组件命名和封装边界优先于“炫技样式”

## 路由与 demo 说明

- 默认首页重定向到 `/demo`
- `demo` 模块是模板能力演示，包含快速开始、核心特性、目录结构和运行时交互
- `demo` 自身按 views / components / stores / api / types /
  locales 分层，作为新业务模块的参考
- `empty` 页面用于兜底路由

## 相关示例

专项能力示例已拆到根目录 `examples/`：

- `vup example add mock`：MSW mock 接入示例（`examples/mock`）
- `vup example add pwa`：PWA 接入示例（`examples/pwa`）
- `vup example add qiankun`：qiankun 子应用接入示例（`examples/qiankun`）

## 文档地址

### 框架与工程

- [Vue 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Vue Router](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Vue i18n](https://vue-i18n.intlify.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

### 项目内相关文档

- [根目录 README](../../README.md)
- [@vup/http 文档](../../packages/http/README.md)
- [@vup/ui 文档](../../packages/ui/README.md)

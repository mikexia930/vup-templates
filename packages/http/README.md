# @vup/http

基于 `axios` 的共享请求层基础包，服务于 vup-templates 中的 Vue / Electron /
Capacitor 等模板。

## 设计目标

- **共享基础能力**：拦截器、错误处理、统一数据解包。
- **应用保留适配层**：每个应用仍保留
  `src/api/request.ts`，处理本应用的 token、路由跳转、提示策略。
- **模块接口就近管理**：业务接口函数继续放在 `src/modules/<name>/api/`。

## 快速接入

运行 `vup package add http` 并选择 `@vup/http`，再为实际使用方声明依赖，例如
`pnpm --filter web add "@vup/http@workspace:*"`。认证和跳转逻辑按项目需要配置。

```ts
import { createHttpClient } from '@vup/http';

const request = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE || '',
  getAccessToken: () => localStorage.getItem('access_token'),
  getLocale: () => localStorage.getItem('locale') || 'en_US',
  onUnauthorized: () => {
    localStorage.removeItem('access_token');
    window.location.href = '/login';
  },
  onResponseError: (_error, message) => {
    console.error('[http]', message);
  },
  onBusinessError: (_error, message) => {
    console.warn('[http business]', message);
  },
  // 推荐保持默认 true：如果后端返回不符合 ApiResponse，会立即抛错。
  strictResponse: true,
});

export default request;
```

## 请求取消

所有方法默认并行。同一客户端内的独立页面请求相同资源，互不取消。旧项目若依赖 GET 自动取消，需要显式选择
`takeLatest`。

```ts
request.get('/tasks', {
  params: { q: keyword },
  mode: 'takeLatest',
  cancelKey: 'tasks:search',
  cancelScope: 'tasks',
});
```

- `takeLatest` 取消同 key 的旧请求。`takeFirst`
  在同 key 请求尚未完成时拒绝新请求。
- 这两种策略未传 key 时按方法、地址和参数生成。搜索时使用稳定的 key，让不同关键词也能互相替换。
- `cancel(key)` 取消该 key 的所有请求。`cancelAll(scope)`
  只取消该作用域，省略作用域时取消全部。作用域不改变 key。
- 被取消的请求会拒绝，可用 `request.isCanceled(error)`
  判断。默认不触发全局错误提示，`silentCancel: false` 可开启提示。

## 返回结构约定

默认按下面结构解包：

```ts
interface ApiResponse<T = unknown> {
  code: number;
  data?: T;
  message?: string | null;
}
```

- 默认 `code === 0` 视为成功。
- 若你的后端成功码不是 `0`，可通过 `isSuccessCode` 自定义。
- 默认 `strictResponse: true`，响应结构不符合 `ApiResponse` 会立即抛错。
- 在 `strictResponse: true` 下，`code` 字段必须存在且为 number；`data` /
  `message` 允许省略，兼容部分后端返回。
- 若你的后端存在非标准结构响应，可显式配置 `strictResponse: false`
  透传原始数据。
- 当 `code` 非成功码时，会触发
  `onBusinessError`，便于统一处理业务失败提示或埋点。

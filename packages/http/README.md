# @vup/http

Vue 模板自带
`fetch`。多个应用需要统一响应解包、错误处理或取消策略时，再接入这个 Axios 客户端。

在工作区根目录执行。将 `web` 换成应用包名，已有该功能包时跳过第一条命令。

```bash
vup package add http --template @vup/http
pnpm --filter web add "@vup/http@workspace:*"
pnpm install
```

## 接入业务接口

在应用的请求入口创建一次客户端。下面将客户端和模块接口放在一起演示。设置
`VITE_API_BASE_URL=/api` 后，调用 `listTasks('vue')` 应请求 `/api/tasks?q=vue`。

```ts
import { createHttpClient } from '@vup/http';

export const api = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export function listTasks(q: string) {
  return api.get<{ id: number; title: string }[]>('/tasks', {
    params: { q },
    mode: 'takeLatest',
    cancelKey: 'tasks:search',
  });
}
```

- 从模板的 `fetch` 切换时，将 `query` 改成 `params`。在应用层按需提供
  `getAccessToken`、`getLocale` 和 `onUnauthorized`，保留自己的登录和跳转逻辑。
- 默认要求响应带数字 `code`。例如 `{"code":0,"data":[]}`
  返回空数组。非成功码触发 `onBusinessError` 并抛错，成功码可用 `isSuccessCode`
  调整。`strictResponse: false` 允许直接返回没有数字 `code`
  的响应体。网络和 HTTP 错误由 `onResponseError` 处理。
- 连续搜索时，确认页面只显示最后一次结果。请求默认并行，示例用稳定的 `cancelKey`
  和 `takeLatest` 取消前一次请求。`takeFirst` 则在同键请求未完成时拒绝新请求。

## 取消请求

用 `api.cancel(key)` 按键取消，或传入 `cancelScope` 后用 `api.cancelAll(scope)`
按范围取消。不传范围会取消该客户端的全部请求。范围不参与键的匹配。捕获异常时用
`api.isCanceled(error)` 识别取消。取消默认静默，`silentCancel: false`
可开启错误回调。

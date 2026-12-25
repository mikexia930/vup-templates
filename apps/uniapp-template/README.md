# uni-app 模板

默认支持 H5、微信小程序、支付宝小程序和 App。首页显示实际运行平台、窗口尺寸和设备像素比，无需后端。

## 启动与验证

应用独立于根工作区，使用自己的 `pnpm-lock.yaml`。在应用目录执行以下命令。

```bash
pnpm install --ignore-workspace --frozen-lockfile
pnpm dev
```

| 目标         | 开发                 | 构建                   |
| ------------ | -------------------- | ---------------------- |
| H5           | `pnpm dev`           | `pnpm build:h5`        |
| 微信小程序   | `pnpm dev:mp-weixin` | `pnpm build:mp-weixin` |
| 支付宝小程序 | `pnpm dev:mp-alipay` | `pnpm build:mp-alipay` |
| App          | `pnpm dev:app`       | `pnpm build:app`       |

- 开发产物位于 `dist/dev/<平台>`，构建产物位于
  `dist/build/<平台>`。H5 开发时打开终端显示的地址。
- 小程序用对应开发者工具导入 `mp-weixin` 或 `mp-alipay`
  产物目录，配置自己的 AppID。微信默认校验请求域名，接入后端时配置合法域名。
- App 命令编译资源。真机调试和签名打包使用 HBuilderX。模板不预设 Android 权限，按实际功能配置
  `src/manifest.json`，发布前核对最终安装包。
- 在应用目录运行 `pnpm test` 和
  `pnpm type-check`，再验证目标平台构建和交互。`pnpm lint` 和
  `pnpm format:check` 还需先安装根工程工具。

## 按需扩展

其他平台通过 `dev:custom` 和 `build:custom` 传入平台名。先安装与本应用
`@dcloudio/uni-app`
**版本完全一致**的适配包。以下为当前版本接入 QQ 小程序的命令。

```bash
pnpm add --ignore-workspace --save-exact @dcloudio/uni-mp-qq@3.0.0-4030620241128001
pnpm dev:custom mp-qq
pnpm build:custom mp-qq
```

原有的 `dev:mp-qq`、`build:mp-qq`
等可选平台脚本改用上述命令。其他目标按下面的对应关系选择适配包，按平台要求补充清单配置。

- 小程序使用 `@dcloudio/uni-<平台名>`，如
  `mp-baidu`、`mp-jd`、`mp-kuaishou`、`mp-lark`、`mp-toutiao`、`mp-xhs`。
- 鸿蒙 `app-harmony` 使用 `@dcloudio/uni-app-harmony`。
- `quickapp-webview`、`quickapp-webview-huawei` 和 `quickapp-webview-union` 共用
  `@dcloudio/uni-quickapp-webview`。

仅 H5 服务端渲染（SSR）需要额外安装 Vuex，当前编译器会查找它。普通 H5、小程序和 App 可跳过此步骤。

```bash
pnpm add --ignore-workspace -D vuex@4.1.0
pnpm build:h5:ssr
```

当前 uni-app 的服务端渲染器要求 Vue
3.4.21。升级编译器时同步核对 Vue、H5 路由和各平台适配包的兼容性。

## 修改页面

首页入口在
`src/pages/index/index.vue`。切换语言后刷新，确认保留上次选择。调整 H5 窗口大小，确认尺寸同步变化。

替换首页时，把入口中的 `Demo` 换成业务组件，再删除
`src/modules/demo/`。示例只用页面状态，不需要安装状态管理库。

- 在 `src/pages.json` 注册页面。`src/pages/<name>/index.vue`
  负责页面入口，业务组件、状态和接口放在 `src/modules/<name>/`。
- 模块文案放在 `src/modules/<name>/locales/`，例如
  `t('demo.title')`。共用文案放在 `src/locales/common/`。新增语言时，在
  `src/locales/` 添加对应的聚合文件并在 `index.ts` 注册。
- 跨端页面优先使用 `view`、`text` 等原生组件和 `uni.*`
  API。仅 H5 可用的浏览器对象放在 H5 条件编译分支中。

## HTTP 请求

业务接口放在 `src/modules/<name>/api/`，复用 `src/common/api/index.ts` 中的
`http`。底层使用应用内 `src/libs/http` 提供的 `uni.request` 封装。

在应用的 `.env.local` 中设置
`VITE_API_BASE_URL=https://api.example.com/v1`，然后重新启动或构建。此时
`http.get('/tasks')` 请求
`https://api.example.com/v1/tasks`。传完整地址会跳过前缀。H5 可以使用同源路径，小程序和 App 请使用完整地址并配置目标平台允许的域名。

- `Accept-Language` 跟随当前界面语言。调用方可用 `header` 覆盖默认请求头。
- 普通成功响应按 `{ code, data, message }` 解析，`code === 0` 时返回
  `data`。接口格式不同，可在创建实例时调整 `isSuccessCode` 或用
  `strictResponse: false` 接收非标准响应。
- 成功的 HEAD 请求和 204、205 响应返回 `undefined`。HTTP 错误保留
  `error.status`。
- 默认不读写登录凭证，也不自动弹出提示。需要鉴权时，在应用实例配置
  `getAccessToken` 和 `onUnauthorized`。错误提示可由页面处理，也可配置
  `onResponseError` 和 `onBusinessError`。`silent` 跳过错误提示，仍会返回失败。

### 并发与取消

请求默认并行。搜索时若只保留最后一次结果，使用 `takeLatest` 和固定的
`cancelKey`。用 `cancelScope` 标记同一页面的请求，离开页面时只取消这一组。

```ts
import { onUnload } from '@dcloudio/uni-app';
import { http } from '@/common/api';

function search(keyword: string) {
  return http.get('/search', {
    params: { keyword },
    mode: 'takeLatest',
    cancelKey: 'home-search',
    cancelScope: 'home',
  });
}

onUnload(() => http.cancelAll('home'));
```

需要忽略重复提交时使用 `takeFirst`。两种策略都可通过 `http.isCanceled(error)`
识别取消。仅指定 `cancelKey` 不会自动取消请求。

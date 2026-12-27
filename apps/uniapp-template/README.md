# uni-app 模板

默认支持 H5、微信小程序、支付宝小程序和 App。首页显示实际运行平台、窗口尺寸和设备像素比，无需后端。

## 启动与验证

应用独立于根工作区，使用自己的 `pnpm-lock.yaml`。在应用目录执行以下命令。

```bash
pnpm install --ignore-workspace --frozen-lockfile
pnpm dev
```

H5 默认在本机的 `9308` 端口预览。同一局域网内的手机需要访问时，使用
`pnpm dev --host`。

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
  `t('demo.title')`。共用文案放在
  `src/locales/common/`。模块文案按目录名自动加载。新增语言时，在
  `src/locales/index.ts` 注册公共文案，并添加对应的模块文案和切换入口。
- 跨端页面优先使用 `view`、`text` 等原生组件和 `uni.*`
  API。仅 H5 可用的浏览器对象放在 H5 条件编译分支中。

## HTTP 请求

业务接口放在 `src/modules/<name>/api/`，复用 `src/common/api` 的
`http`。在应用的 `.env.local` 设置
`VITE_API_BASE_URL=https://api.example.com/v1`，重启开发服务。

```ts
import { http } from '@/common/api';

export function listTasks(page: number) {
  return http.get<{ id: number; title: string }[]>('/tasks', {
    params: { page },
  });
}
```

- 相对路径保留接口前缀，完整地址直接使用。H5 可用同源路径，小程序和 App 使用完整地址。
- 请求头 `Accept-Language` 跟随界面语言，单次请求可用 `header`
  覆盖。默认超时 15 秒，`timeout` 单位为毫秒。
- HTTP 2xx 原样返回 `uni.request` 的 `res.data`。例如 `{ code, data }`
  会完整保留。HEAD、204 和 205 成功时返回 `undefined`。HTTP 错误保留
  `error.status` 和 `error.response`。
- 业务模块按接口约定处理业务码、登录、错误提示和重复提交。请求默认并行，设置
  `cancelKey` 不会自动取消请求。
- 调用 `http.cancel(key)` 取消同名请求，或用 `cancelScope`
  分组，在页面卸载时调用
  `http.cancelAll(scope)`。不传范围会取消当前实例的全部请求。用
  `http.isCanceled(error)` 识别取消。

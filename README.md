# VUP Template

VUP 的基础工程是一个 pnpm Monorepo。应用、共享包和示例直接使用各自的
`package.json`。VUP CLI 负责创建项目和添加资源，日常开发与构建可以直接用 pnpm。

## 快速开始

建议使用 Node.js 22.12+ 和 pnpm 10。下面以 Vue 应用为例。

```bash
npm install -g vup-cli
vup init my-project
cd my-project
vup app add web  # 选择 vue
pnpm install
pnpm --filter web dev
```

直接开发模板仓库时，在仓库根目录运行 `pnpm install`，再运行
`pnpm --dir apps/vue-template dev`。维护 CLI 应用模板请看
[`apps/cli-template`](./apps/cli-template/README.md)。

需要 AI 协作时，用 `vup skill init` 和 `vup skill add` 配置项目指令。
`.agents/project.md` 记录已接入的应用和常用命令。长期决策及原因按需沉淀到项目的
`MEMORY.md`，模板不预建该文件。

## 工程结构

| 位置                  | 维护内容                         |
| --------------------- | -------------------------------- |
| `package.json`        | 根工程命令、公共开发工具         |
| `pnpm-workspace.yaml` | 工作区成员、共同升级的依赖版本   |
| `apps/`               | 各技术栈应用                     |
| `packages/`           | 可按需接入的共享包               |
| `examples/`           | 演示共享能力的使用方式           |
| `_shared/`            | 主题样式和静态资源               |
| `.agents/`            | 人和 AI 共用的项目事实与开发约定 |
| `deploy/`             | 部署配置                         |

## 依赖与版本

- 谁直接使用依赖，谁在自己的 `package.json`
  中声明。只在一个应用中使用的依赖就地维护版本。
- Vue、Vue Router、Pinia 和 Vue I18n 的公共版本由根工作区的 `catalog`
  维护。按需声明，例如 `"vue": "catalog:"`。升级时修改对应条目，在根目录执行
  `pnpm install` 并验证使用方。
- 内部包使用 `workspace:*`。共享组件在 `peerDependencies`
  中写明支持的宿主版本范围。
- 添加应用前，已有工程应核对模板引用的 Catalog 条目和版本要求。不要直接覆盖项目的版本。
- [uni-app](./apps/uniapp-template/README.md)
  使用独立依赖和锁文件。在应用目录执行
  `pnpm install --ignore-workspace --frozen-lockfile`，再运行
  `pnpm dev`。根工作区的批量命令不会包含独立应用。

## 🎨 \_shared/assets 主题与使用方法

`_shared/assets/styles` 统一维护全局主题与设计令牌：

- `base-colors.scss`：基础色板（0-9）
- `base-size.scss`：间距/圆角/字号/行高/控件高度
- `theme.scss`：语义色（primary/success/warning/error/info/neutral）
- `tailwind.scss`：把语义色与尺寸映射到 Tailwind `@theme`

**使用方式（Web/Vite 项目示例）**

1. 引入语义主题（CSS 变量）

```ts
import '@_shared/assets/styles/theme.scss';
```

2. 使用 Tailwind 令牌（如项目启用 Tailwind），大部分模板已载入。

```ts
import '@_shared/assets/styles/tailwind.scss';
```

## 📖 模板概览

应用模板位于 `apps/<名称>-template/`，专项示例位于 `examples/`。

`.template.config.json` 是基座资源清单，按资源类型分组：

- 根 `name` / `version` / `description`：当前模板仓库元信息
- `apps`：正式模板层，使用 `vup app add <name>`
- `packages`：共享功能包层，使用 `vup package add <name>`
- `examples`：Examples 参考层，使用 `vup example add <name>`
- `skills`：AI 引导文件，使用 `vup skill init/add/update`

资源类型由所在分组决定，条目内部不再重复声明 `type`。

| 模板                   | 技术栈                         | 适用场景                             | 文档                                            |
| ---------------------- | ------------------------------ | ------------------------------------ | ----------------------------------------------- |
| **vue-template**       | Vue 3 + Vite + TypeScript      | SPA 应用、管理后台、企业级前端       | [查看文档](./apps/vue-template/README.md)       |
| **nuxt-template**      | Nuxt 4 + Vue 3 + TypeScript    | 全栈应用、SEO 友好网站、博客         | [查看文档](./apps/nuxt-template/README.md)      |
| **vitepress-template** | VitePress + Vue 3 + Markdown   | 文档网站、技术博客、产品介绍         | [查看文档](./apps/vitepress-template/README.md) |
| **nest-template**      | NestJS + TypeScript + TypeORM  | API 服务、微服务、企业级后端         | [查看文档](./apps/nest-template/README.md)      |
| **qiankun-template**   | Qiankun + Vue 3 + Vite         | 微前端应用、子应用模板               | [查看文档](./apps/qiankun-template/README.md)   |
| **uniapp-template**    | UniApp + Vue 3 + TypeScript    | 移动应用、小程序、H5 应用            | [查看文档](./apps/uniapp-template/README.md)    |
| **capacitor-template** | Capacitor + Vue 3 + TypeScript | 混合移动应用、桌面应用               | [查看文档](./apps/capacitor-template/README.md) |
| **electron-template**  | Electron + Vue 3 + Vite        | 桌面应用                             | [查看文档](./apps/electron-template/README.md)  |
| **wxt-template**       | WXT + Vue 3 + TypeScript       | Chrome 扩展、Firefox 插件、Edge 扩展 | [查看文档](./apps/wxt-template/README.md)       |
| **cli-template**       | Node.js CLI                    | 命令行工具模板                       | [查看文档](./apps/cli-template/README.md)       |
| **component-template** | Vue 3 + Vite Library Mode      | Vue 组件库模板                       | [查看文档](./apps/component-template/README.md) |
| **package-template**   | TypeScript + tsup              | 纯 TS npm 包、基建库、SDK            | [查看文档](./apps/package-template/README.md)   |
| **mcp-template**       | MCP + TypeScript               | MCP 服务器开发框架                   | [查看文档](./apps/mcp-template/README.md)       |

### 添加功能包与示例

命令参数是目录名。以 HTTP 包为例，运行 `vup package add http`，再选择
`@vup/http`。在实际使用它的应用中添加 `"@vup/http": "workspace:*"`。

应用默认不依赖 `packages/` 中的功能包。`vup package add`
将包源码放入工作区，使用方需声明 `workspace:*`
依赖，并按包文档完成插件注册或配置。示例按自身依赖安装，`vup example add mock`
可直接使用 MSW，不需要共享包。

## 📦 功能包概览

`packages/`
目录用于沉淀可复用的功能包（组件库、业务组件、服务模块），供各应用按需引用：

| 包名                 | 技术栈/说明          | 适用场景                   | 文档                                         |
| -------------------- | -------------------- | -------------------------- | -------------------------------------------- |
| **@vup/ui**          | Element Plus + Vue 3 | UI 组件封装、组件库适配层  | [查看文档](./packages/ui/README.md)          |
| **@vup/ui-mobile**   | Ionic Vue + Vue 3    | 移动端 UI 组件封装层       | [查看文档](./packages/ui-mobile/README.md)   |
| **@vup/iconfont**    | Iconfont + Vue 3     | 图标字体组件封装           | [查看文档](./packages/iconfont/README.md)    |
| **@vup/richeditor**  | WangEditor + Vue 3   | 富文本编辑器封装           | [查看文档](./packages/richeditor/README.md)  |
| **@vup/nest-upload** | NestJS + TypeORM     | 文件上传模块（可复用）     | [查看文档](./packages/nest-upload/README.md) |
| **@vup/pwa**         | PWA + TypeScript     | PWA 配置预设与运行时接入层 | [查看文档](./packages/pwa/README.md)         |
| **@vup/http**        | Axios + TypeScript   | 统一请求层、拦截器与解包   | [查看文档](./packages/http/README.md)        |

## 🧪 示例工程

`examples/` 目录是
**Examples 参考层**，用于放置“单能力、单目标”的示例工程。它们属于接入参考，不属于正式模板：

- 不会作为 `vup app add` 的正式模板出现
- 通过 `vup example add <name>` 获取或查看
- 主要用于验证能力包接入、构建链路和 monorepo 兼容
- 每个示例都尽量只展示一个主题，避免和正式模板职责混在一起

| 命令                      | 示例目录             | 说明                   | 文档                                     |
| ------------------------- | -------------------- | ---------------------- | ---------------------------------------- |
| `vup example add mock`    | **examples/mock**    | MSW 接入示例           | [查看文档](./examples/mock/README.md)    |
| `vup example add pwa`     | **examples/pwa**     | `@vup/pwa` 接入示例    | [查看文档](./examples/pwa/README.md)     |
| `vup example add qiankun` | **examples/qiankun** | qiankun 子应用接入示例 | [查看文档](./examples/qiankun/README.md) |
| `vup example add ui`      | **examples/ui**      | UI 使用示例            | [查看文档](./examples/ui/README.md)      |

当前示例默认端口：

- `examples/mock`：`9391`
- `examples/pwa`：`9392`
- `examples/qiankun`：`9393`
- `examples/ui`：`9399`

## 🌐 请求层分层约定（推荐）

Vue、Electron 和 Capacitor 默认使用应用内的 fetch 适配，Nuxt 使用框架自带的请求能力。各模板都可独立运行。

1. 应用请求适配放在
   `src/api/request.ts`，按项目需要处理接口地址、语言、认证和错误。
2. 业务接口放在 `src/modules/<name>/api/`，类型按真实接口定义。

Nuxt 按文件路由组织页面，用 `useFetch` 或 `useAsyncData`
加载首屏数据，交互时按需调用 `$fetch`。业务接口可放在 `src/api/`，服务端接口放在
`src/server/api/`。

当多个使用 fetch 适配的应用需要复用统一请求能力（axios 实例工厂、通用拦截器、统一解包）时，再按需接入可选共享包
`@vup/http`，把上面第 1 层替换为基于 `@vup/http` 的适配：

```bash
vup package add http  # 选择 @vup/http
```

参考文档：

- [vue-template 自包含请求适配](./apps/vue-template/src/api/request.ts)
- [@vup/http 共享请求层（可选）](./packages/http/README.md)

## 🧪 Mock / 内置示例接口

应用默认不启用 MSW。Nuxt 通过 `src/server/api/`
提供示例接口，Vue、Electron 和 Capacitor 的演示数据由各自的 Demo 模块提供。

需要模拟真实请求时，运行 `vup example add mock`，参考
[MSW 示例](./examples/mock/README.md)。将处理函数放在使用方项目内，仅在开发环境启动拦截。

## 🧭 Nuxt 模块化例外（重要）

Nuxt 受框架约定影响，`pages/components/composables` 不应强行迁移到
`modules/`。推荐采用“拆散式模块化”：

- `pages/<domain>/*`：页面入口与路由
- `components/<domain>/*`：业务组件
- `stores/<domain>/*`：业务状态
- `api/<domain>.ts`：业务接口
- i18n 使用 `<domain>.*` 命名空间

该方式既保留 Nuxt 约定收益，也能维持业务域边界清晰。

## ✅ 模板验收清单（建议）

在模板仓库运行
`node --test apps/workspace.test.mjs`，核对工作区成员和各模板的检查脚本。测试还会在临时目录单独安装 uni-app 依赖，验证类型检查、H5 和微信小程序构建。

根据本次改动选择相关检查。

- 路由：模板首页与核心页面可正常访问，示例工程的介绍页可独立打开
- i18n：中英文切换正常
- 示例交互：如接入 mock / pwa / qiankun，对应示例行为可验证
- 请求分层：`app/api/request.ts`（自包含，必要时基于 `@vup/http`）+
  `module/api/*` 边界清晰
- 可选能力：开启/关闭后行为符合预期，且不污染正式模板

## 🔧 开发工具

### 代码检查

改动单个应用、共享包或示例时，在对应目录执行 `pnpm type-check`、`pnpm lint` 和
`pnpm format:check`。再按改动范围运行测试和构建。

改动公共配置时，在根目录检查整个工作区。

```bash
pnpm type-check:all
pnpm lint:all
pnpm format:check:all
```

- uni-app 独立安装和检查。它的类型检查和构建只需自身依赖，Lint 和格式检查还需安装根工程工具。
- Nuxt 和 WXT 在安装时生成类型。若跳过了安装脚本，在对应应用目录执行
  `pnpm run postinstall`。

需要自动修改文件时，再运行 `pnpm lint:fix` 或 `pnpm format`。根目录的
`pnpm lint:fix:all` 和 `pnpm format:all` 会修改整个工作区。

### 版本管理

推荐流程是：

```bash
# 1. 确认改动
git status

# 2. 提交本次业务/文档/模板改动
git add .
git commit -m "feat: your change"

# 3. 生成版本号、CHANGELOG、release commit 和 Git tag
pnpm release

# 4. 确认 release-it 生成的结果
git log --oneline --decorate -5
git status

# 5. 推送业务提交、release 提交和 tag
git push --follow-tags
```

当前 `release-it` 配置位于根 `package.json`：

- 使用 `@release-it/conventional-changelog` 生成/更新 `CHANGELOG.md`
- 提交信息：`chore: release v${version}`
- 会创建 release commit 和 Git tag
- `git.push` 为 `false`，所以最后需要人工执行 `git push --follow-tags`
- `npm.publish` 为 `false`，不会发布 npm 包

注意：不要把业务改动留到 `pnpm release` 里一起提交。先用普通 `git commit`
提交业务改动，再让 `release-it` 只负责版本提交和 tag。

### 构建和部署

```bash
# 构建主工作区应用
pnpm build:all

# Vercel 预览部署
pnpm deploy:preview

# Vercel 生产部署
pnpm deploy:prod

# 启动 NestJS 的 Docker 环境
cd apps/nest-template
pnpm docker:up
```

## 🌍 环境变量配置

### 使用方法

1. 复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

2. 根据实际需求修改 `.env.local` 中的配置

### Vite 环境变量规则

- **客户端变量**：必须以 `VITE_` 开头
- **服务端变量**：可以任意命名（如 `NODE_ENV`）

### 变量优先级（从高到低）

1. `.env.local`（本地环境，不提交到 Git）
2. `.env.development`（开发环境）
3. `.env.production`（生产环境）
4. `.env`（通用环境）

### 常用配置

```bash
# 应用基础配置
VITE_APP_TITLE=应用标题
VITE_APP_DESCRIPTION=应用描述
VITE_API_BASE_URL=https://api.example.com

# 功能开关
# 仅适用于采用 MSW 示例启动方式的项目
VITE_ENABLE_MOCK=true
VITE_ENABLE_DEVTOOLS=true
VITE_ENABLE_ANALYTICS=false
```

## 🚀 部署方案

### 前端应用部署

- **Vercel**: VitePress、Vue、Nuxt 应用（推荐）
- **Netlify**: 静态站点
- **GitHub Pages**: 文档站点

### 后端应用部署

- **Docker**: 应用容器化部署（推荐，详见下方）
- **Railway**: 无服务器部署
- **Heroku**: 传统云平台部署

### Docker 容器化部署

项目提供了完整的 Docker Compose 部署方案，适用于生产环境（DAU ≤ 5000）。

#### 特性

- 🐳 **Docker Compose** - 一键启动所有服务
- 📦 **Volume 映射** - 更新时只需替换文件并重启，无需 rebuild 镜像
- 🔒 **资源限制** - CPU、内存、进程数限制，防止资源耗尽
- 📊 **健康检查** - 自动检测服务健康状态
- 💾 **数据持久化** - 数据库和上传文件持久化存储

#### 快速开始

1. **构建应用**（仅示例，请根据实际项目路径调整）

   ```bash
   # 构建 API 服务
   cd apps/nest-template
   pnpm build
   cp -r .output ../../deploy/builds/api

   # 构建前端（仅示例，请根据实际项目路径调整）
   cd apps/nuxt-template
   pnpm build
   cp -r .output ../../deploy/builds/frontend
   ```

2. **配置环境变量**

   ```bash
   cd deploy
   cp .env.example .env
   # 编辑 .env 文件，配置数据库、API、域名等信息
   ```

3. **启动服务**

   ```bash
   docker-compose up -d
   ```

4. **运行数据库迁移**
   ```bash
   docker-compose --profile migration run --rm migration
   ```

#### 详细文档

完整的部署文档、配置说明、故障排查等，请查看：[Docker 部署文档](./deploy/README.md)

### 移动应用发布

- **App Store**: iOS 应用
- **Google Play**: Android 应用
- **小程序平台**: 微信、支付宝等

### Vercel 自动部署

#### 配置说明

项目已配置 `vercel.json` 文件，支持多应用部署：

```json
{
  "buildCommand": "cd apps/{project_name} && pnpm build",
  "outputDirectory": "apps/{project_name}/.output",
  "installCommand": "pnpm install --no-frozen-lockfile",
  "devCommand": "cd apps/{project_name} && pnpm dev"
}
```

#### 部署步骤

1. **在 Vercel 控制台创建项目**
2. **设置环境变量**：
   - `PROJECT_NAME`: 要部署的应用名称（如 `vitepress-template`）
3. **连接 GitHub 仓库**
4. **自动部署**：推送到 main 分支即可自动部署

#### 支持的应用

- `vitepress-template` - 文档网站
- `vue-template` - Vue 应用
- `nuxt-template` - Nuxt 应用

## 🌟 最佳实践

### 1. Monorepo 管理

- 使用 pnpm workspace 管理依赖
- 共享配置和工具链
- 统一的代码规范

### 2. 版本控制

- 先提交业务改动，再用 release-it 生成版本提交、CHANGELOG 和 Git tag
- 语义化版本号
- 远端 push 需要人工执行 `git push --follow-tags`，避免模板仓库误发布

### 3. 代码质量

- ESLint + Prettier 统一代码风格
- TypeScript 类型安全
- VSCode 预置配置（推荐安装相关扩展）
- 自动化测试和 CI/CD

### 4. 部署策略

- 环境变量管理
- 自动化部署流程
- 多环境配置

## 📚 文档

### 模板文档

每个模板都有详细的文档说明，包含技术栈、使用方法、配置说明等：

- [Vue 3 模板文档](./apps/vue-template/README.md) - SPA 应用开发
- [Nuxt 4 模板文档](./apps/nuxt-template/README.md) - 全栈应用开发
- [VitePress 模板文档](./apps/vitepress-template/README.md) - 文档网站开发
- [NestJS 模板文档](./apps/nest-template/README.md) - 后端 API 开发
- [Qiankun 模板文档](./apps/qiankun-template/README.md) - 微前端应用
- [UniApp 模板文档](./apps/uniapp-template/README.md) - 跨平台移动应用
- [Capacitor 模板文档](./apps/capacitor-template/README.md) - 混合应用开发
- [Electron 模板文档](./apps/electron-template/README.md) - 桌面应用开发
- [WXT 模板文档](./apps/wxt-template/README.md) - 浏览器扩展开发
- [CLI 模板文档](./apps/cli-template/README.md) - 命令行工具开发
- [Component 模板文档](./apps/component-template/README.md) - 组件库开发
- [Package 模板文档](./apps/package-template/README.md) - 纯 TypeScript 包开发
- [MCP 模板文档](./apps/mcp-template/README.md) - MCP 服务器开发

### 功能包文档

功能包详细文档请参考 [功能包概览](#-功能包概览) 表格中的文档链接。

### 部署文档

- [Docker 部署文档](./deploy/README.md) - 完整的 Docker Compose 部署方案

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

MIT License - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

感谢以下开源项目的支持：

- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Nuxt](https://nuxt.com/) - Vue.js 全栈框架
- [VitePress](https://vitepress.dev/) - Vue 驱动的静态站点生成器
- [NestJS](https://nestjs.com/) - Node.js 企业级框架
- [UniApp](https://uniapp.dcloud.net.cn/) - 跨平台应用开发框架
- [Capacitor](https://capacitorjs.com/) - 混合应用开发平台
- [Electron](https://www.electronjs.org/) - 桌面应用开发框架
- [Qiankun](https://qiankun.umijs.org/) - 微前端框架
- [WXT](https://wxt.dev/) - 浏览器扩展开发框架
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [pnpm](https://pnpm.io/) - 快速、节省磁盘空间的包管理器
- [release-it](https://github.com/release-it/release-it) - 版本管理和发布工具
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- [Element Plus](https://element-plus.org/) - Vue 3 组件库
- [WangEditor](https://www.wangeditor.com/) - 富文本编辑器
- [Iconfont](https://www.iconfont.cn/) - 图标字体库

---

**Happy Coding! 🎉**

# WXT 浏览器扩展模板

发布包只包含弹窗和设置页，只申请 `storage`
权限。不会替换新标签页、向网页注入脚本或启动后台任务。

## 运行

在工作区根目录执行 `pnpm install`。安装时 `wxt prepare` 会生成 `.wxt/`
下的类型和配置。跳过安装脚本时，在扩展目录执行 `pnpm run postinstall`。

进入扩展目录后运行 `pnpm dev` 或
`pnpm dev:firefox`。点击扩展图标，打开设置，修改标题并保存。重新打开弹窗后会显示新标题。留空保存可恢复扩展名。

开发时 WXT 会为热更新添加后台脚本和额外权限。核对发布权限时，查看下方构建目录里的
`manifest.json`，跳过带 `-dev` 后缀的目录。

## 修改示例

- `src/entrypoints/popup/App.vue` 读取标题和扩展版本，打开浏览器的扩展设置页。
- `src/entrypoints/options/App.vue` 编辑标题。保存失败时保留输入，方便重试。
- `src/common/extension-state.ts` 通过 `browser.storage.local` 读写
  `popupTitle`，供两个页面复用。

按业务需要增加入口。在 `wxt.config.ts`
和各入口中核对权限、网址匹配范围及对浏览器默认行为的影响。

## 验证和打包

在扩展目录运行 `pnpm test`、`pnpm type-check`、`pnpm lint` 和
`pnpm format:check`。

- Chrome 使用 `pnpm build`，在 `chrome://extensions/`
  开启开发者模式，加载已解压的 `.output/chrome-mv3/`。
- Firefox 使用 `pnpm build:firefox`，在 `about:debugging#/runtime/this-firefox`
  临时加载 `.output/firefox-mv2/manifest.json`。
- 分别用 `pnpm zip` 和 `pnpm zip:firefox` 打包。

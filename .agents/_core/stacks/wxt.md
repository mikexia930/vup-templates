# Stack: WXT

- 默认入口为 `popup` 和 `options`。发布包仅申请 `storage` 权限。
- 通过 `wxt/browser`
  调用浏览器 API。弹窗关闭后会销毁，需要保留的数据写入扩展存储，写入成功再提示用户。
- 改动权限或 manifest 前，说明对用户的影响。后台脚本、网页注入和新标签页替换按需添加。
- `.wxt/` 由 `pnpm run postinstall`
  生成。按目标浏览器验证实际操作，权限以发布包的 manifest 为准。

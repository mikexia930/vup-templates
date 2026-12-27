import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
// eslint-disable-next-line test/no-import-node-test -- 使用 Node 内置测试运行器。
import { test } from 'node:test';
import { h } from 'vue';
import { renderToString } from 'vue/server-renderer';

const { name } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const { VInput } = await import(name);
const require = createRequire(import.meta.url);

test('组件和样式可通过包入口导入', () => {
  assert.equal(require(name).VInput.name, VInput.name);
  assert.ok(existsSync(require.resolve(`${name}/style.css`)));
});

test('原生属性传给输入框，数值 0 可清空，按钮不提交表单', async () => {
  const html = await renderToString(h(VInput, { id: 'amount', value: 0, clearable: true }));
  assert.match(html, /<input[^>]*id="amount"/);
  assert.match(html, /<button[^>]*type="button"/);
});

test('空值、只读和禁用状态不显示清空按钮', async () => {
  for (const props of [{ value: '' }, { readonly: true }, { disabled: true }]) {
    const html = await renderToString(h(VInput, { value: 'a', clearable: true, ...props }));
    assert.doesNotMatch(html, /<button/);
  }
});

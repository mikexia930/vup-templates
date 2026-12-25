import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 用 Node 验证扩展的存储行为。
import { test } from 'node:test';

const local = {};
globalThis.browser = { runtime: { id: 'test' }, storage: { local } };
const { getPopupTitle, savePopupTitle } = await import('./extension-state.ts');

test('弹窗标题只读取字符串，未设置时让页面使用扩展名', async () => {
  for (const value of [undefined, false, 42, '   ']) {
    local.get = async () => ({ popupTitle: value });
    assert.equal(await getPopupTitle(), '');
  }
});

test('保存时去掉首尾空格，留空恢复默认标题', async () => {
  const data = {};
  local.get = async (key) => ({ [key]: data[key] });
  local.set = async (values) => Object.assign(data, values);
  local.remove = async (key) => delete data[key];

  await savePopupTitle('  我的工具  ');
  assert.equal(await getPopupTitle(), '我的工具');
  await savePopupTitle('  ');
  assert.deepEqual(data, {});
});

test('读取、保存、重置失败时将错误交给页面处理', async () => {
  local.get =
    local.set =
    local.remove =
      async () => {
        throw new Error('Storage unavailable');
      };
  await assert.rejects(getPopupTitle(), /Storage unavailable/);
  await assert.rejects(savePopupTitle('工具'), /Storage unavailable/);
  await assert.rejects(savePopupTitle(''), /Storage unavailable/);
});

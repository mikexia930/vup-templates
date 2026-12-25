import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 使用 Node 测试扩展存储，不依赖浏览器进程。
import { test } from 'node:test';
import { reactive } from 'vue';

const local = {};
globalThis.browser = { runtime: { id: 'test' }, storage: { local } };
const { getExtensionSettings, getFeatureEnabled, saveExtensionSettings, setFeatureEnabled } =
  await import('./extension-state.ts');

test('未设置和无效的值使用默认值，保留显式关闭的选项', async () => {
  local.get = async () => ({});
  assert.deepEqual(await getExtensionSettings(), { enableBadge: true, enableNotifications: true });
  assert.equal(await getFeatureEnabled(), false);

  local.get = async () => ({
    settings: { enableBadge: false, enableNotifications: 'false' },
    featureEnabled: 'false',
  });
  assert.deepEqual(await getExtensionSettings(), { enableBadge: false, enableNotifications: true });
  assert.equal(await getFeatureEnabled(), false);
});

test('保存 Vue 表单时写入可克隆的普通对象，后续编辑不改变已保存的值', async () => {
  let stored;
  local.set = async (value) => {
    stored = structuredClone(value);
  };
  const draft = reactive({ enableBadge: false, enableNotifications: true });
  await saveExtensionSettings(draft);
  draft.enableBadge = true;
  assert.deepEqual(stored, { settings: { enableBadge: false, enableNotifications: true } });
  await setFeatureEnabled(true);
  assert.deepEqual(stored, { featureEnabled: true });
});

test('存储失败时让页面处理错误，避免误报保存成功', async () => {
  local.get = local.set = async () => {
    throw new Error('Storage unavailable');
  };
  await assert.rejects(getFeatureEnabled(), /Storage unavailable/);
  await assert.rejects(getExtensionSettings(), /Storage unavailable/);
  await assert.rejects(setFeatureEnabled(true), /Storage unavailable/);
  await assert.rejects(
    saveExtensionSettings({ enableBadge: true, enableNotifications: false }),
    /Storage unavailable/
  );
});

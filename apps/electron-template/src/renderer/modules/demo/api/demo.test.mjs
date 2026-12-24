import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 直接测试渲染进程调用的桥接方法。
import { test } from 'node:test';
import demo from './demo.ts';

const { getDemoRuntimeInfo } = demo;

test('浏览器预览可以在没有 preload 的情况下打开', async () => {
  globalThis.window = { location: { protocol: 'http:' }, navigator: { userAgent: 'Chrome' } };
  assert.equal((await getDemoRuntimeInfo()).platform, 'browser');
});

test('桌面应用缺少 preload 时报告错误，不返回浏览器预览数据', async () => {
  globalThis.window = { location: { protocol: 'file:' }, navigator: { userAgent: 'Chrome' } };
  await assert.rejects(getDemoRuntimeInfo(), /bridge/i);
});

test('开发窗口缺少 preload 时也报告错误', async () => {
  globalThis.window = { location: { protocol: 'http:' }, navigator: { userAgent: 'Electron/38' } };
  await assert.rejects(getDemoRuntimeInfo(), /bridge/i);
});

test('桥接调用失败后可以重新读取真实版本', async () => {
  const info = { appVersion: '1.0.3' };
  const bridge = {
    getRuntimeInfo: async () => {
      throw new Error('IPC unavailable');
    },
  };
  globalThis.window = { electronTemplate: bridge };
  await assert.rejects(getDemoRuntimeInfo(), /IPC unavailable/);
  bridge.getRuntimeInfo = async () => info;
  assert.deepEqual(await getDemoRuntimeInfo(), info);
});

import assert from 'node:assert/strict';
import { getEventListeners } from 'node:events';
import { fileURLToPath } from 'node:url';
// eslint-disable-next-line test/no-import-node-test -- 使用 Node 内置测试运行器。
import { test } from 'node:test';

import { createServer } from 'vite';
import {
  createVupPwaPlugin,
  createVupPwaPreset,
  getVupPwaState,
  registerVupPwa,
} from '../src/index.ts';

test('服务端不访问浏览器 API', async () => {
  assert.equal(await registerVupPwa(), null);
  assert.equal((await getVupPwaState()).isSupported, false);
});

function mockBrowser(t, worker) {
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { matchMedia: () => ({ matches: false }) },
  });
  Object.defineProperty(navigator, 'serviceWorker', { configurable: true, value: worker });
  t.after(() => {
    delete globalThis.window;
    delete navigator.serviceWorker;
  });
}

test('浏览器支持 Service Worker 不代表当前页面已经注册或受控', async (t) => {
  const worker = { getRegistration: async () => undefined, controller: null };
  mockBrowser(t, worker);
  assert.equal((await getVupPwaState()).isRegistered, false);
  worker.getRegistration = async () => ({ scope: '/' });
  const state = await getVupPwaState();
  assert.equal(state.isRegistered, true);
  assert.equal(state.isControllingPage, false);
});

test('预设统一注册范围和清单语言，仅预缓存静态资源', () => {
  const preset = createVupPwaPreset({ appName: 'Demo', lang: 'en-US', scope: '/demo/' });
  assert.equal(preset.scope, '/demo/');
  assert.equal(preset.manifest.scope, preset.scope);
  assert.equal(preset.manifest.lang, 'en-US');
  assert.equal(preset.manifest.start_url, '/demo/');
  assert.equal(preset.manifest.icons[0].src, '/demo/pwa/icon-192.png');
  assert.equal(createVupPwaPreset({ appName: 'Demo' }).scope, undefined);
  assert.equal(preset.workbox.runtimeCaching, undefined);
  assert.equal(preset.devOptions.enabled, false);
  assert.equal(preset.registerType, 'prompt');
});

test('关闭清单时给出配置错误，避免静默跳过注册', () => {
  assert.throws(
    () => createVupPwaPlugin({ appName: 'Demo', overrides: { manifest: false } }),
    /manifest: false/
  );
});

test('已等待的更新和注册后出现的更新都能确认，首次未受控只刷新一次', async (t) => {
  // 只替换 Vite 虚拟模块，按 Workbox 的两种时序驱动真实运行时入口。
  const server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    plugins: [
      {
        name: 'test-pwa',
        resolveId: (id) => (id.startsWith('virtual:pwa-') ? id : null),
        load(id) {
          if (id === 'virtual:pwa-info') return 'export const pwaInfo = {}';
          if (id === 'virtual:pwa-register')
            return 'export const registerSW = navigator.serviceWorker.register';
        },
      },
    ],
  });
  t.after(() => server.close());
  const runtime = await server.ssrLoadModule('/src/runtime.ts');
  let refresh;
  const messages = [];
  const registration = {
    waiting: { postMessage: (data) => messages.push(data) },
    active: { state: 'activated' },
  };
  const worker = {
    controller: {},
    register(options) {
      refresh = options.onNeedRefresh;
      refresh();
      refresh();
      options.onRegisteredSW('/sw.js', registration);
    },
  };
  mockBrowser(t, worker);
  let reloads = 0;
  window.location = { reload: () => reloads++ };
  const updates = [];
  let registered;
  const result = await runtime.registerVupPwa({
    onRegistered: (value) => {
      registered = value;
    },
    onNeedRefresh(value) {
      assert.equal(value, registered);
      updates.push(value);
    },
  });
  assert.equal(result, registration);
  assert.deepEqual(updates, [registration]);
  await runtime.activateWaitingVupPwa(result);
  assert.deepEqual(messages, [{ type: 'SKIP_WAITING' }]);
  assert.equal(reloads, 0);

  worker.controller = null;
  registration.waiting = null;
  await runtime.activateWaitingVupPwa(result);
  assert.equal(reloads, 0);
  refresh();
  assert.deepEqual(updates, [registration, registration]);
  await runtime.activateWaitingVupPwa(result);
  await runtime.activateWaitingVupPwa(result);
  assert.equal(reloads, 1);

  // 另一个已受控标签页会让新版停留在 waiting，当前未受控页需要等激活后再刷新。
  for (const state of ['activated', 'redundant']) {
    await t.test(`未受控页面等待 ${state} 后移除监听`, async () => {
      const waiting = Object.assign(new EventTarget(), {
        state: 'installed',
        postMessage: (data) => messages.push(data),
      });
      registration.waiting = waiting;
      refresh();
      const before = reloads;
      messages.length = 0;
      await runtime.activateWaitingVupPwa(result);
      assert.deepEqual(messages, [{ type: 'SKIP_WAITING' }]);
      await runtime.activateWaitingVupPwa(result);
      assert.equal(getEventListeners(waiting, 'statechange').length, 1);
      waiting.state = 'activating';
      waiting.dispatchEvent(new Event('statechange'));
      assert.equal(reloads, before);
      waiting.state = state;
      waiting.dispatchEvent(new Event('statechange'));
      assert.equal(reloads, before + Number(state === 'activated'));
      assert.equal(getEventListeners(waiting, 'statechange').length, 0);
    });
  }
});

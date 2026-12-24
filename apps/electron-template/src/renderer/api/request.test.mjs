import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 用 Node 测试运行器和 Vite 加载渲染进程代码。
import { test } from 'node:test';
import { createServer } from 'vite';

async function renderer(t, { base, legacy, href = 'file:///app/index.html#/demo' } = {}) {
  const vite = await createServer({
    configFile: false,
    envFile: false,
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, watch: null },
    define: {
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(base) ?? 'undefined',
      'import.meta.env.VITE_API_BASE': JSON.stringify(legacy) ?? 'undefined',
    },
  });
  t.after(() => vite.close());
  globalThis.window = { location: new URL(href) };
  const { default: request } = await vite.ssrLoadModule('/src/renderer/api/request.ts');
  const { default: i18n } = await vite.ssrLoadModule('/src/renderer/locales/index.ts');
  return { request, i18n };
}

const storage = {
  getItem: () => null,
  removeItem: () => {},
};
Object.defineProperty(globalThis, 'localStorage', { value: storage });

test('打包后保留接口前缀和查询参数，语言跟随当前界面', async (t) => {
  const { request, i18n } = await renderer(t, { base: 'https://api.test/v1/', legacy: '/old' });
  t.mock.method(globalThis, 'fetch', async (url, { headers }) =>
    Response.json({ url, lang: headers.get('Accept-Language') })
  );
  const result = await request.get('/tasks?group=a', { query: { page: 0, done: false, q: null } });
  assert.equal(result.url, 'https://api.test/v1/tasks?group=a&page=0&done=false');
  assert.equal(result.lang, 'zh-CN');
  i18n.global.locale.value = 'en-US';
  assert.equal((await request.get('tasks')).lang, 'en-US');
  assert.equal((await request.get('https://other.test/tasks')).url, 'https://other.test/tasks');
});

test('没有绝对地址时，桌面端在发送请求前给出配置提示', async (t) => {
  const { request } = await renderer(t);
  const fetch = t.mock.method(globalThis, 'fetch', async (url) => Response.json(url));
  await assert.rejects(request.get('/tasks'), /VITE_API_BASE_URL/);
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal(await request.get('https://api.test/tasks'), 'https://api.test/tasks');
});

test('开发窗口支持旧配置和相对前缀，401 不读写登录信息', async (t) => {
  const { request } = await renderer(t, { href: 'http://localhost:9309/#/demo', legacy: '/api' });
  const read = t.mock.method(storage, 'getItem', () => 'existing');
  const remove = t.mock.method(storage, 'removeItem');
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 401 }));
  await assert.rejects(request.get('/tasks'), { status: 401 });
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, 'http://localhost:9309/api/tasks');
  assert.equal(options.headers.has('Authorization'), false);
  assert.equal(read.mock.callCount(), 0);
  assert.equal(remove.mock.callCount(), 0);
});

test('POST 保留调用方请求头和取消信号，空响应无需解析 JSON', async (t) => {
  const { request } = await renderer(t, { legacy: 'https://api.test' });
  const { signal } = new AbortController();
  const headers = { 'Accept-Language': 'fr', Authorization: 'Custom' };
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://api.test/tasks');
    assert.equal(options.signal, signal);
    assert.equal(options.headers.get('Authorization'), 'Custom');
    assert.equal(options.headers.get('Accept-Language'), 'fr');
    assert.equal(options.headers.get('Content-Type'), 'application/json');
    assert.equal(options.body, '{"done":true}');
    return new Response(null, { status: 204 });
  });
  assert.equal(await request.post('/tasks', { done: true }, { signal, headers }), undefined);
});

test('HEAD 和 205 无需响应体，普通响应仍检查 JSON', async (t) => {
  const { request } = await renderer(t, { base: 'https://api.test' });
  t.mock.method(globalThis, 'fetch', async (_, { method }) => {
    if (method === 'DELETE') return new Response(null, { status: 205 });
    return new Response('not JSON');
  });
  assert.equal(await request('/tasks', { method: 'head' }), undefined);
  assert.equal(await request('/tasks', { method: 'DELETE' }), undefined);
  await assert.rejects(request.get('/tasks'), SyntaxError);
});

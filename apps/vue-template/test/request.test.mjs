import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 复用 Node 内置测试运行器。
import { after, test } from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  envFile: false,
  server: { middlewareMode: true, watch: null },
  define: { 'import.meta.env.VITE_API_BASE_URL': JSON.stringify('/api/') },
});
after(() => vite.close());

const { default: request } = await vite.ssrLoadModule('/src/api/request.ts');
const { default: i18n } = await vite.ssrLoadModule('/src/locales/index.ts');
globalThis.window = { location: { origin: 'https://app.test' } };
Object.defineProperty(globalThis, 'localStorage', {
  get() {
    throw new Error('基础请求不应读写本地登录信息');
  },
});

test('GET 使用配置的接口前缀，保留查询参数和当前语言', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, { headers }) =>
    Response.json({ url, language: headers.get('Accept-Language') })
  );
  const result = await request.get('/tasks', { query: { page: 0, done: false, q: null } });
  assert.equal(result.url, 'https://app.test/api/tasks?page=0&done=false');
  assert.equal(result.language, i18n.global.locale.value);
  const initial = i18n.global.locale.value;
  t.after(() => {
    i18n.global.locale.value = initial;
  });
  i18n.global.locale.value = initial === 'en-US' ? 'zh-CN' : 'en-US';
  assert.equal((await request.get('/tasks')).language, i18n.global.locale.value);
});

test('不自动读取凭证，401 保留状态码和已有登录信息', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 401 }));
  await assert.rejects(request.get('/tasks'), { status: 401 });
  assert.equal(fetch.mock.calls[0].arguments[1].headers.has('Authorization'), false);
});

test('POST 发送 JSON，保留调用方指定的请求头和取消信号', async (t) => {
  const { signal } = new AbortController();
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    assert.equal(options.signal, signal);
    assert.equal(options.headers.get('Authorization'), 'Custom');
    assert.equal(options.headers.get('Accept-Language'), 'fr');
    assert.equal(options.headers.get('Content-Type'), 'application/json');
    assert.equal(options.body, JSON.stringify({ done: true }));
    return Response.json({ ok: true });
  });
  const headers = { Authorization: 'Custom', 'Accept-Language': 'fr' };
  assert.deepEqual(await request.post('/tasks', { done: true }, { headers, signal }), { ok: true });
});

for (const [method, status] of [
  ['DELETE', 204],
  ['POST', 205],
  ['head', 200],
]) {
  test(`${method} ${status} 成功且没有响应体时返回 undefined`, async (t) => {
    t.mock.method(globalThis, 'fetch', async () => new Response(null, { status }));
    assert.equal(await request('/tasks/1', { method }), undefined);
  });
}

test('HEAD 失败时保留 HTTP 错误', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }));
  await assert.rejects(request('/tasks/1', { method: 'HEAD' }), { status: 404 });
});

test('普通响应中的无效 JSON 仍然报错', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('not JSON'));
  await assert.rejects(request.get('/tasks'), SyntaxError);
});

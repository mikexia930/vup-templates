import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
// eslint-disable-next-line test/no-import-node-test -- 使用应用自带的 Vite 加载 TypeScript 和模块文案。
import { after, test } from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false,
  envFile: false,
  // 请求测试不加载工作区根目录的 Tailwind 配置。
  css: { postcss: { plugins: [] } },
  resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
  define: { 'import.meta.env.VITE_API_BASE_URL': JSON.stringify('https://api.test/v1/') },
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, watch: null },
});
after(() => vite.close());

const storage = [];
globalThis.localStorage = { getItem: () => 'zh-CN', setItem() {} };
globalThis.uni = {
  getStorageSync(key) {
    storage.push(key);
    return 'existing';
  },
  removeStorageSync(key) {
    storage.push(key);
  },
  showToast() {
    assert.fail('请求层不应自行弹窗');
  },
};
const { http } = await vite.ssrLoadModule('/src/common/api/index.ts');
const { switchLanguage, getCurrentLocale } = await vite.ssrLoadModule('/src/locales/index.ts');
const { createHttpClient } = await vite.ssrLoadModule('/src/libs/http/index.ts');

function respond(statusCode = 200, data = { code: 0, data: 'ok' }) {
  const calls = [];
  globalThis.uni.request = (options) => {
    calls.push(options);
    queueMicrotask(() => options.success({ statusCode, data }));
    return { abort: () => options.fail({ errMsg: 'request:fail abort' }) };
  };
  return calls;
}

test('默认请求保留接口前缀和当前语言，401 不读取或删除登录信息', async () => {
  const calls = respond(401);
  await assert.rejects(http.get('/tasks'), { status: 401 });
  assert.equal(calls[0].url, 'https://api.test/v1/tasks');
  assert.equal(calls[0].header['Accept-Language'], 'zh-CN');
  assert.equal(calls[0].header.Authorization, undefined);
  assert.deepEqual(storage, []);
  switchLanguage('en-US');
  await assert.rejects(http.get('https://other.test/tasks'), { status: 401 });
  assert.equal(calls[1].url, 'https://other.test/tasks');
  assert.equal(calls[1].header['Accept-Language'], 'en-US');
});

test('显式鉴权可用，调用方设置的请求头不分大小写优先', async () => {
  const calls = respond();
  const client = createHttpClient({ getAccessToken: () => 'test', getLocale: () => 'zh-CN' });
  await client.get('/tasks');
  assert.equal(calls[0].header.Authorization, 'Bearer test');
  const header = { authorization: 'Custom', 'accept-language': 'fr', 'content-type': 'text/plain' };
  await client.post('/tasks', 'body', { header });
  assert.deepEqual(calls[1].header, header);
  await client.get('/tasks', { skipAuth: true });
  assert.equal(calls[2].header.Authorization, undefined);
});

test('两个页面同时读取同一资源时默认互不取消', async () => {
  respond();
  assert.deepEqual(await Promise.all([http.get('/tasks'), http.get('/tasks')]), ['ok', 'ok']);
});

test('按页面取消同名并行请求和无 key 的写入，不影响其他页面', async () => {
  respond();
  const load = (cancelScope) =>
    http.get('/tasks', { mode: 'parallel', cancelKey: 'list', cancelScope });
  const results = Promise.allSettled([
    load('left'),
    load('left'),
    http.post('/edit', {}, { cancelScope: 'left' }),
    load('right'),
  ]);
  http.cancelAll('left');
  const settled = await results;
  assert.ok(settled.slice(0, 3).every((item) => http.isCanceled(item.reason)));
  assert.equal(settled[3].value, 'ok');
});

test('显式 takeLatest 只保留最后一次搜索，takeFirst 忽略重复提交', async () => {
  const calls = respond();
  const search = (q) =>
    http.get('/search', { params: { q }, mode: 'takeLatest', cancelKey: 'search' });
  const first = search('a');
  const last = search('ab');
  await assert.rejects(first, http.isCanceled);
  assert.equal(await last, 'ok');
  const save = () => http.post('/save', {}, { mode: 'takeFirst' });
  const pending = save();
  await assert.rejects(save(), http.isCanceled);
  assert.equal(await pending, 'ok');
  assert.equal(calls.length, 3);
});

test('HEAD、204 和 205 成功时无需响应体，普通响应仍按约定校验', async () => {
  for (const status of [204, 205]) {
    respond(status, '');
    assert.equal(await http.delete('/tasks/1'), undefined);
  }
  respond(200, '');
  assert.equal(await http.request({ method: 'HEAD', url: '/tasks' }), undefined);
  await assert.rejects(http.get('/tasks'), /ApiResponse/);
});

test('silent 只关闭业务错误提示，不吞掉异常', async () => {
  respond(200, { code: 4, message: 'rejected' });
  const messages = [];
  const client = createHttpClient({ onBusinessError: (_, message) => messages.push(message) });
  await assert.rejects(client.get('/tasks', { silent: true }), /rejected/);
  assert.deepEqual(messages, []);
  await assert.rejects(client.get('/tasks'), /rejected/);
  assert.deepEqual(messages, ['rejected']);
});

test('平台未回调 abort 时也能取消，迟到的响应不触发 401 钩子', async () => {
  const calls = [];
  let unauthorized = 0;
  globalThis.uni.request = (options) => {
    calls.push(options);
    return { abort() {} };
  };
  const client = createHttpClient({ onUnauthorized: () => unauthorized++ });
  const result = client.get('/tasks', { cancelKey: 'list' });
  client.cancel('list');
  calls[0].success({ statusCode: 401 });
  await assert.rejects(result, client.isCanceled);
  assert.equal(unauthorized, 0);
});

test('主动配置登录后，401 仍会通知业务', async () => {
  respond(401);
  let status;
  const client = createHttpClient({
    onUnauthorized: (error) => {
      status = error.status;
    },
  });
  await assert.rejects(client.get('/me'), { status: 401 });
  assert.equal(status, 401);
});

test('单个任务中止失败不阻止页面清理其他请求', async () => {
  globalThis.uni.request = () => ({
    abort() {
      throw new Error('task ended');
    },
  });
  const results = Promise.allSettled([http.get('/left'), http.get('/right')]);
  http.cancelAll();
  assert.ok((await results).every((item) => http.isCanceled(item.reason)));
});

test('不支持的语言不能覆盖当前界面和请求头', async () => {
  switchLanguage('zh-CN');
  switchLanguage('invalid');
  const calls = respond();
  await http.get('/me');
  assert.equal(getCurrentLocale(), 'zh-CN');
  assert.equal(calls[0].header['Accept-Language'], 'zh-CN');
});

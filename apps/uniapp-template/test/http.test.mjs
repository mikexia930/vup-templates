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
let savedLocale = 'zh-CN';
globalThis.localStorage = {
  getItem: () => savedLocale,
  setItem(key, value) {
    assert.equal(key, 'locale');
    savedLocale = value;
  },
};
globalThis.uni = {
  getStorageSync(key) {
    storage.push(key);
    return 'existing';
  },
  setStorageSync() {},
  removeStorageSync(key) {
    storage.push(key);
  },
  showToast() {
    assert.fail('请求层不应自行弹窗');
  },
};
const { http } = await vite.ssrLoadModule('/src/common/api/index.ts');
const { switchLanguage, getCurrentLocale } = await vite.ssrLoadModule('/src/locales/index.ts');

function respond(statusCode = 200, data = 'ok') {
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
  assert.equal(savedLocale, 'en-US');
  await assert.rejects(http.get('https://other.test/tasks'), { status: 401 });
  assert.equal(calls[1].url, 'https://other.test/tasks');
  assert.equal(calls[1].header['Accept-Language'], 'en-US');
});

test('普通对象、数组、文本和业务响应均原样返回', async () => {
  for (const body of [{ id: 17 }, [{ id: 17 }], 'ok', { code: 0, data: { id: 17 } }]) {
    respond(200, body);
    assert.deepEqual(await http.get('/tasks'), body);
  }
});

test('业务字段 code 不决定 HTTP 成败，不丢失同级字段', async () => {
  for (const code of [0, 200, 401]) {
    const body = { code, name: 'category' };
    respond(200, body);
    assert.deepEqual(await http.get('/category'), body);
  }
});

test('GET 查询参数、写入数据和超时传给 uni.request，调用方请求头优先', async () => {
  const calls = respond();
  const header = { authorization: 'Custom', 'accept-language': 'fr', 'content-type': 'text/plain' };
  await http.get('/tasks', { params: { page: 2 } });
  await http.post('/tasks', 'body', { header, timeout: 3000 });
  assert.deepEqual(calls[0].data, { page: 2 });
  assert.equal(calls[0].timeout, 15000);
  assert.equal(calls[1].method, 'POST');
  assert.equal(calls[1].data, 'body');
  assert.equal(calls[1].timeout, 3000);
  assert.deepEqual(calls[1].header, header);
});

test('并行读取和同名二进制写入都不会自动取消或合并', async () => {
  const calls = respond();
  const write = (n) => http.put('/save', new Uint8Array([n]).buffer, { cancelKey: 'save' });
  await Promise.all([http.get('/tasks'), http.get('/tasks'), write(1), write(2)]);
  assert.equal(calls.length, 4);
  assert.deepEqual([...new Uint8Array(calls[3].data)], [2]);
});

test('按页面取消同名请求和无 key 的写入，不影响其他页面', async () => {
  respond();
  const load = (cancelScope) => http.get('/tasks', { cancelKey: 'list', cancelScope });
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

test('主动取消后，即使平台没有回调或稍后返回成功，请求也只以取消结束', async () => {
  let pending;
  let aborted = false;
  globalThis.uni.request = (options) => {
    pending = options;
    return {
      abort() {
        aborted = true;
      },
    };
  };
  const result = http.get('/tasks', { cancelKey: 'list' });
  http.cancel('list');
  pending.success({ statusCode: 200, data: 'late' });
  await assert.rejects(result, http.isCanceled);
  assert.equal(aborted, true);
});

test('HEAD、204 和 205 成功时返回 undefined，普通空字符串保留', async () => {
  for (const status of [204, 205]) {
    respond(status, '');
    assert.equal(await http.delete('/tasks/1'), undefined);
  }
  respond(200, '');
  assert.equal(await http.request({ method: 'HEAD', url: '/tasks' }), undefined);
  assert.equal(await http.get('/tasks'), '');
});

test('HTTP 错误保留状态和响应体，网络超时和主动取消可区分', async () => {
  const response = { message: 'busy' };
  respond(503, response);
  await assert.rejects(http.get('/tasks'), { status: 503, response });
  globalThis.uni.request = ({ fail }) => fail({ errMsg: 'request:fail timeout' });
  await assert.rejects(http.get('/tasks'), { timeout: true, canceled: false });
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
  assert.equal(savedLocale, 'zh-CN');
  assert.equal(calls[0].header['Accept-Language'], 'zh-CN');
});

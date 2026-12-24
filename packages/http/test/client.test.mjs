import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 使用 Node 内置测试运行器。
import { test } from 'node:test';
import { createHttpClient } from '../src/index.ts';

function client() {
  const http = createHttpClient();
  http.instance.defaults.adapter = async (config) => {
    await new Promise((resolve) => setImmediate(resolve));
    return { config, data: { code: 0, data: config.params?.q }, status: 200, headers: {} };
  };
  return http;
}

test('两个页面同时 GET 同一资源时互不取消', async () => {
  const http = client();
  const load = (cancelScope) => http.get('/tasks', { params: { q: 'a' }, cancelScope });
  assert.deepEqual(await Promise.all([load('left'), load('right')]), ['a', 'a']);
});

test('搜索显式指定 takeLatest 和固定 key 才会取消不同关键词的旧请求', async () => {
  const http = client();
  const search = (q) =>
    http.get('/search', { params: { q }, mode: 'takeLatest', cancelKey: 'search' });
  const first = search('a');
  const last = search('ab');
  await assert.rejects(first, http.isCanceled);
  assert.equal(await last, 'ab');
});

test('takeFirst 保留第一个请求', async () => {
  const http = client();
  const load = () => http.get('/tasks', { mode: 'takeFirst', params: { q: 'a' } });
  const first = load();
  await assert.rejects(load(), http.isCanceled);
  assert.equal(await first, 'a');
});

test('按作用域取消同一页面的所有并行请求，不影响其他页面', async () => {
  const http = client();
  const load = (cancelScope) => http.get('/tasks', { mode: 'parallel', cancelScope });
  const results = Promise.allSettled([load('left'), load('left'), load('right')]);
  await Promise.resolve();
  http.cancelAll('left');
  const [a, b, c] = await results;
  assert.ok(http.isCanceled(a.reason) && http.isCanceled(b.reason));
  assert.equal(c.status, 'fulfilled');
});

test('共享请求层对示例和普通地址使用相同的响应校验', async () => {
  const http = client();
  http.instance.defaults.adapter = async (config) => ({ config, data: '<html>', status: 200 });
  for (const url of ['/tasks', '/api/template-demo/tasks']) {
    await assert.rejects(http.get(url), {
      message: '响应结构不符合 ApiResponse 约定，请检查后端返回格式。',
    });
  }
});

import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 使用真实 SDK 客户端验证协议。
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import pkg from '../package.json' with { type: 'json' };

test('stdio 使用项目名称及版本，公开工具校验输入并返回搜索结果', { timeout: 10000 }, async (t) => {
  const client = new Client({ name: 'smoke-test', version: '1.0.0' });
  const errors = [];
  client.onerror = (error) => errors.push(error.message);
  t.after(() => client.close());
  await client.connect(
    new StdioClientTransport({ command: process.execPath, args: ['.output/server.js'] })
  );
  assert.deepEqual(client.getServerVersion(), { name: pkg.name, version: pkg.version });
  const { tools } = await client.listTools();
  assert.ok(tools.some((tool) => tool.name === 'search_public_docs'));

  const search = (args) => client.callTool({ name: 'search_public_docs', arguments: args });
  for (const args of [{}, { query: '   ' }, { query: 1 }]) {
    assert.equal((await search(args)).isError, true);
  }
  const result = await search({ query: ' vup ' });
  assert.match(result.content[0].text, /VUP/);
  assert.equal(result.structuredContent.matches.length, 1);
  assert.deepEqual((await search({ query: 'no-such-doc' })).structuredContent.matches, []);
  assert.deepEqual(errors, []);
});

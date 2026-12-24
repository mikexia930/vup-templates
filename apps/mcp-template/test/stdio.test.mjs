import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- 直接使用 Node 内置测试运行器。
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

test('构建产物可以通过 stdio 初始化、列出并调用公开工具', { timeout: 10000 }, async (t) => {
  const client = new Client({ name: 'smoke-test', version: '1.0.0' });
  const errors = [];
  client.onerror = (error) => errors.push(error.message);
  t.after(() => client.close());

  await client.connect(
    new StdioClientTransport({ command: process.execPath, args: ['.output/server.js'] }),
    { timeout: 5000 }
  );
  const { tools } = await client.listTools();
  assert.ok(tools.some((tool) => tool.name === 'search_public_docs'));
  const result = await client.callTool({ name: 'search_public_docs', arguments: { query: 'VUP' } });
  assert.match(result.content[0].text, /VUP/);
  assert.deepEqual(errors, []);
});

import assert from 'node:assert/strict';
import { once } from 'node:events';
// eslint-disable-next-line test/no-import-node-test -- 使用临时端口测试本地 HTTP 服务。
import { test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { createHttpServer } from '../.output/http.js';

test('两个 HTTP 客户端分别初始化后都能调用工具', { timeout: 10000 }, async (t) => {
  const http = createHttpServer().listen(0, '127.0.0.1');
  t.after(() => http.close());
  await once(http, 'listening');
  const endpoint = new URL(`http://127.0.0.1:${http.address().port}/mcp`);
  for (const query of ['VUP', 'MCP']) {
    const client = new Client({ name: 'http-test', version: '1.0.0' });
    try {
      await client.connect(new StreamableHTTPClientTransport(endpoint));
      const result = await client.callTool({ name: 'search_public_docs', arguments: { query } });
      assert.ok(result.content[0].text.includes(query));
    } finally {
      await client.close();
    }
  }
});

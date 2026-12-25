import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import pkg from '../../package.json' with { type: 'json' };

const docs = [
  'VUP 使用 pnpm 管理工作区，在应用目录运行 pnpm build 构建项目。',
  'MCP 服务默认通过 stdio 连接，运行 pnpm test 验证工具调用。',
];

export function createMcpServer() {
  const server = new McpServer({ name: pkg.name, version: pkg.version });

  server.registerTool(
    'search_public_docs',
    {
      description: '按关键词搜索本地示例文档',
      inputSchema: { query: z.string().trim().min(1, '请输入搜索关键词') },
      outputSchema: { matches: z.array(z.string()) },
    },
    ({ query }) => {
      const keyword = query.toLowerCase();
      const matches = docs.filter((doc) => doc.toLowerCase().includes(keyword));
      return {
        content: [{ type: 'text', text: matches.join('\n') || '未找到匹配的文档' }],
        structuredContent: { matches },
      };
    }
  );

  return server;
}

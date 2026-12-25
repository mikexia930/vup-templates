import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createHttpServer } from './http.js';
import { createMcpServer } from './tools/index.js';

const mode = process.env.MCP_MODE;
if (process.argv.includes('--remote') || mode === 'http' || mode === 'sse') {
  const port = Number(process.env.PORT ?? 9316);
  const http = createHttpServer();
  http.listen(port, '127.0.0.1', () => {
    const address = http.address();
    if (address && typeof address !== 'string') {
      console.error(`MCP HTTP http://127.0.0.1:${address.port}/mcp`);
    }
  });
} else {
  createMcpServer()
    .connect(new StdioServerTransport())
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}

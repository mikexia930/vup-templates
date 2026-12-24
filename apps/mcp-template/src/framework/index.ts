// framework/index.ts
// MCP 框架核心 API

export { defineTool } from './defineTool.js';
export { requireAuth, setAuthConfig } from './requireAuth.js';
export { createToolRegistry } from './toolRegistry.js';
export { createMcpServer } from './createServer.js';
export type {
  McpServerConfig,
  ToolContext,
  ToolDefinition,
  ToolHandler,
  ToolRegistry,
} from './types.js';

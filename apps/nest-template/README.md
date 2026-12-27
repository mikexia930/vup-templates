# NestJS API 服务

在工作区根目录运行 `pnpm install`，然后进入应用目录运行 `pnpm dev:watch`。访问
`http://localhost:9310/`，应返回 `Hello World!`。

端口从进程环境变量 `PORT` 读取，默认值见
`.env.example`。模板不会自动加载环境文件，也不需要数据库、缓存或 Docker。

## 开发与验证

- 入口在 `src/main.ts`。业务模块放在 `src/<模块名>/`，在 `AppModule`
  或上级模块的 `imports` 中注册。
- Controller 处理 HTTP 请求，Service 承载业务逻辑。按需添加 DTO、验证、认证和持久化。
- `pnpm test` 运行源码旁的单元测试，`pnpm test:e2e` 通过真实 HTTP 请求验证接口。
- `pnpm type-check`、`pnpm lint`、`pnpm format:check` 检查源码和测试。

## 构建与启动

```bash
pnpm build
pnpm start:prod
```

运行入口为
`.output/main.js`，需要安装生产依赖。选择数据库后再配置数据源和迁移命令。

## 按需接收文件

使用模板已有的 Express 适配器，在应用目录运行
`pnpm add -D @types/multer`。在业务 Controller 上用
`@UseInterceptors(FileInterceptor('file', { limits: { fileSize: 2 * 1024 * 1024 } }))`
接收单个文件。`FileInterceptor` 从 `@nestjs/platform-express` 导入，方法参数用
`@UploadedFile(new ParseFilePipe()) file: Express.Multer.File`。客户端以
`multipart/form-data` 提交 `file`
字段。按业务需求增加鉴权、内容校验和存储，无需预装数据库。详见
[Nest 文件上传](https://docs.nestjs.com/techniques/file-upload)。

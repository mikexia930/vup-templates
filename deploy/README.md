# Docker Compose 部署

工作区的 `deploy/`
提供 Nest、Nuxt、MariaDB 和 Nginx 的组合示例。命令从工作区根目录执行，按项目替换应用目录名。

## 准备构建产物

以下示例假设已安装依赖，Nest 在 `apps/api`，Nuxt 在
`apps/admin`。从工作区根目录执行，首次使用空的构建目录。

```bash
pnpm --dir apps/api build
pnpm --dir apps/admin build
mkdir -p deploy/builds/api deploy/builds/admin
cp -R apps/api/.output apps/api/package.json deploy/builds/api/
cp -R apps/admin/.output deploy/builds/admin/
```

- API 容器读取 `builds/api/package.json` 安装生产依赖，再启动
  `.output/main.js`。只复制编译结果会缺少 `@nestjs/core`
  等依赖。更新依赖时用干净的构建目录重新安装，避免沿用旧
  `node_modules`。如依赖工作区源码，需先将其打包为独立可安装的产物。
- Admin 容器启动 `builds/admin/.output/server/index.mjs`。保留整个
  `.output`，包括静态资源。

## 核对配置

1. 首次使用时从 `deploy/.env.example` 创建
   `deploy/.env`，填写实际配置。保留已有环境文件，勿提交敏感值。示例会映射数据库端口，按实际需要限制访问。
2. `deploy/nginx/conf.d/default.conf` 默认将 HTTP 转到 HTTPS。替换示例域名，核对
   `deploy/nginx/ssl/` 下的证书和密钥路径。
3. Nginx 原样转发 `/api/` 和 `/admin/`。基础 Nest 仅提供 `GET /`，不会自动读取
   `GLOBAL_PREFIX`。在 `app.listen` 前设置 `app.setGlobalPrefix('api')`
   或调整代理。Nuxt 在该子路径运行时设置 `APP_BASE_URL=/admin/`，并核对
   `API_BASE_URL`。

从根目录进入 `deploy/`，确保数据卷所需目录存在。以下命令只校验 Compose 配置。

```bash
cd deploy
mkdir -p data/mariadb data/uploads
docker compose config --quiet
```

## 启动和验收

确认目标环境和备份后，在 `deploy/` 运行 `docker compose up -d`。用
`docker compose ps` 和 `docker compose logs --tail 50 api admin nginx`
检查启动结果。访问 `/admin/` 并请求实际 API。`/health`
由 Nginx 直接返回，不能证明后端可用。

基础 Nest 没有数据库迁移脚本，跳过 `migration`。只有项目已配置数据源并实现
`migration:run:prod` 时，才按项目发布流程单独执行迁移。

## 更新和维护

- 更新前保留上一版构建目录和数据备份。先把新版放入独立目录，再替换对应的挂载内容。只更新业务代码时可在
  `deploy/` 下运行 `docker compose restart api` 或
  `docker compose restart admin`。环境变量或挂载配置变更后用
  `docker compose up -d` 重新应用配置。
- API 启动脚本根据 `node_modules/.package-lock.json`
  判断是否安装依赖。更新依赖时使用干净的 API 目录。不要混入开发机的
  `node_modules`。
- 端口映射、资源上限和日志轮转见 `docker-compose.yml`。数据目录依赖启动时的
  `PWD`，从 `deploy/` 运行 Compose。变更路径前核对已有挂载和备份。
- 数据库备份、恢复和监控见[脚本说明](./scripts/README.md)。恢复前核对目标数据库和备份时间，先在隔离环境验证。代理路径和证书以
  `nginx/conf.d/default.conf` 为准。

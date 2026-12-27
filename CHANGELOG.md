# Changelog

## VUP 模板 4.0.0（待发布）

- 使用 pnpm
  10 的默认 Catalog 管理共用版本。应用自行声明直接依赖，uni-app 保持独立安装。新增资源前先将 CLI 升到 4.3.0，再运行
  `vup template update`。
- 新模板不再分发 `@vup/mock` 和 `@vup/nest-upload`。改用 `example-mock`
  的 MSW 示例和 Nest 的 `FileInterceptor`。已有项目可以保留原包。
- 主动替换源码时，注意 HTTP 默认并行、PWA 状态读取改为异步、UI 使用公开入口。保留项目自己的鉴权、构建和部署配置。更新模板缓存不会替换项目源码。
- AI 协作指令 2.2.0 保留原有八张任务卡，按任务选读。`vup skill update`
  只更新核心规则。根目录入口需对比后单独更新，`MEMORY.md` 由项目按需创建。

# [3.10.0](https://github.com/mikexia930/vup-templates/compare/v3.9.0...v3.10.0) (2026-06-22)

### Features

- 模板自包含化并对齐 AI 指令与文档 ([7aaf134](https://github.com/mikexia930/vup-templates/commit/7aaf134345f03188e2b7c62bc7ceb0831a9ff50f))

# [3.9.0](https://github.com/mikexia930/vup-templates/compare/v3.5.3...v3.9.0) (2026-06-18)

### Bug Fixes

- config 里缺失了 example 统计 ([25c74f1](https://github.com/mikexia930/vup-templates/commit/25c74f19104cd00b2330aecb8cc5c58c1e024b9f))
- 优化skill
  ([5a6a90c](https://github.com/mikexia930/vup-templates/commit/5a6a90ce4ca9378cccafdb3ea94a4c561572a399))
- 优化skill文档 ([242ea66](https://github.com/mikexia930/vup-templates/commit/242ea6622cc9e60e6353ec72c9cba96381d71944))
- 优化skill文档 ([aecdcc0](https://github.com/mikexia930/vup-templates/commit/aecdcc0916e556db0b1e08f3f7a5ea1ff9d7ffc2))

### Features

- example和template解藕 ([1dff1ed](https://github.com/mikexia930/vup-templates/commit/1dff1ed6b33503dcd72a816b39806f3772cc425e))
- 优化 .template.config 结构 ([497f634](https://github.com/mikexia930/vup-templates/commit/497f63488630427899219f94b18781bfa4e388fa))
- 优化模板的demo页面 ([de12b72](https://github.com/mikexia930/vup-templates/commit/de12b727909d6bd2b39395f2b392c06d6889d48b))

### Performance Improvements

- 优化 rules
  ([129cca6](https://github.com/mikexia930/vup-templates/commit/129cca6409452c0c5572260b542453baa489be5b))

## [3.7.4](/compare/v3.7.3...v3.7.4) (2026-05-02)

### Bug Fixes

- 优化skill文档 242ea66

## [3.7.3](/compare/v3.7.2...v3.7.3) (2026-04-29)

### Bug Fixes

- 优化skill文档 aecdcc0

## [3.7.2](/compare/v3.7.1...v3.7.2) (2026-04-26)

## [3.7.1](/compare/v3.7.0...v3.7.1) (2026-04-26)

# [3.7.0](/compare/v3.6.1...v3.7.0) (2026-04-25)

### Features

- 优化模板的demo页面 de12b72

# [](/compare/v3.6.0...vnull) (2026-04-23)

### Bug Fixes

- config 里缺失了 example 统计 25c74f1

# [3.6.0](/compare/v3.5.5...v3.6.0) (2026-04-23)

### Features

- example和template解藕 1dff1ed

## [3.5.5](/compare/v3.5.4...v3.5.5) (2026-04-22)

## [3.5.4](/compare/v3.5.3...v3.5.4) (2026-04-20)

### Performance Improvements

- 优化 rules 129cca6

## [3.5.3](/compare/v3.5.2...v3.5.3) (2026-04-20)

### Bug Fixes

- skill的入口文件名称 d62635b

## [3.5.2](/compare/v3.5.1...v3.5.2) (2026-04-20)

## [3.5.1](/compare/v3.5.0...v3.5.1) (2026-04-09)

### Bug Fixes

- iconfont支持自定义前缀和fontfamily 54f2eed

# [3.5.0](/compare/v3.4.0...v3.5.0) (2026-04-08)

### Features

- 通过项目接口中的features中skills_upload来控制扩展里知识库的显示和隐藏 5dd7f41

## [3.4.3](/compare/v3.4.0...v3.4.3) (2026-04-07)

## [3.4.2](/compare/v3.4.0...v3.4.2) (2026-04-06)

## [3.4.1](/compare/v3.4.0...v3.4.1) (2026-03-30)

# [3.4.0](/compare/v3.3.0...v3.4.0) (2026-03-23)

### Bug Fixes

- 优化依赖关系 6be3b9b

### Features

- 增加skills 821e7cb
- mcp-template 45f24d1

# [3.3.0](/compare/v3.2.1...v3.3.0) (2026-01-21)

### Features

- 拆分iconfont为单独的package d88279d

## [3.2.0](/compare/v1.8.0...v3.2.0) (2026-01-19)

### Bug Fixes

- apps dependences 728c910

### Features

- packages bfd7fcd

# [1.8.0](/compare/v1.7.0...v1.8.0) (2026-01-13)

### Bug Fixes

- uniapp i18n 版本 285a6e4

### Features

- 增加docker部署 b7283c1

# [1.7.0](/compare/v1.6.0...v1.7.0) (2025-11-03)

### Bug Fixes

- 升级到tailwind v4 f4a00cb
- 去除husky里的changeset配置 bc209bf

# [1.6.0](/compare/v1.1.0...v1.6.0) (2025-10-27)

### Bug Fixes

- cli安装后软链接创建失败的问题 112b122
- cli安装后软链接创建失败的问题 f6d5293
- nest模版的env.example文件丢失 3d89f42
- workspace 的文件名错误 329d8a0
- yaml 文件配置错误 e0febdd
- 优化 vercel 配置 49b2f84
- 优化eslint依赖 e8d0d22
- 修改huskey生成模版列表的时机 9af3cb5
- 更新模版列表 c035a33

### Features

- add qiankun template 1525fce
- eslint 配置改用 @antfu/eslint-config 210f60c
- upgrade tailwind v4 2ae0352
- vue 和 vitepress的启动页 8bf9e18
- 优化应用的启动页 3c1b327
- 升级 tailwind 到 v4 6bd76c3
- 增加 electron 模版 a4cc979
- 增加 electron 模版 f576157
- 增加 qiankun 微服务模版 c34c90b
- 子项目依赖优化 55a458a
- 添加 nest-template 的 .env.example 文件 80b4aac
- 配置 changeset ca2b230

# [1.1.0](/compare/7c1b6b3d4e456efd3dee52f5239848ed280bedbf...v1.1.0) (2025-09-17)

### Features

- 增加vercel发布示例 fea660c
- 增加移动端模版 441bafd
- 生成 apps 列表 7c1b6b3
- 配置 changeset 的发布 0e3c8bf

# Quality Rules

## TypeScript

- 避免 `any`，优先用明确类型、泛型或 `unknown` 后收窄。
- 按实际接口契约定义响应类型，优先复用项目已有类型。
- 已配置 auto-import 的项目，不重复导入 Vue/Pinia/router/i18n 常用 API，除非实际项目未配置。

## Vue

- 组件优先使用 `<script setup lang="ts">`。
- 项目已接入 vup UI 包时，优先使用其封装组件：桌面端 `@vup/ui` 的 `V*`，移动端
  `@vup/ui-mobile` 的 `VM*`。
- 业务模块内部自包含，跨模块只从模块 public entry 引用。

## 验证

- 使用目标应用、共享包或示例的检查脚本。验证时避免用自动修复命令改写无关文件。
- 无法运行验证时，在最终说明里明确原因。

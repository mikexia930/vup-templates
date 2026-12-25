import path from 'node:path';
import vue from '@vitejs/plugin-vue';
import AutoImport from 'unplugin-auto-import/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue', 'vue-router', 'vue-i18n'],
      dts: path.resolve(__dirname, 'auto-imports.d.ts'),
      dtsMode: 'overwrite',
      vueTemplate: true,
    }),
  ],
  resolve: {
    // Forge 默认保留符号链接。跟随 pnpm 的真实路径才能解析 Vue 的间接依赖。
    preserveSymlinks: false,
    alias: {
      '@': path.resolve(__dirname, './src/renderer'),
      '@_shared': path.resolve(__dirname, '../../_shared'),
    },
  },
  server: { port: 9309 },
});

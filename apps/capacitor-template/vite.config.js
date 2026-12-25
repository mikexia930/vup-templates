import path from 'node:path';

import vue from '@vitejs/plugin-vue';
import AutoImport from 'unplugin-auto-import/vite';
import { defineConfig, mergeConfig } from 'vite';

export default mergeConfig(
  defineConfig({
    root: '.',
    plugins: [
      vue(),
      AutoImport({
        imports: ['vue', 'vue-router', 'vue-i18n'],
        dts: path.resolve(__dirname, 'auto-imports.d.ts'),
        dtsMode: 'overwrite',
        vueTemplate: true,
        eslintrc: {
          enabled: true,
          filepath: path.resolve(__dirname, './.eslintrc-auto-import.json'),
          globalsPropValue: true,
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@_shared': path.resolve(__dirname, '../../_shared'),
      },
    },
    build: {
      target: 'es2015',
      minify: 'esbuild',
      sourcemap: false,
      outDir: '.output',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['vue', 'vue-router'],
          },
        },
      },
    },
    optimizeDeps: {
      include: ['vue', 'vue-router'],
    },
    server: {
      host: '0.0.0.0',
      port: 9305,
      open: false,
      cors: true,
      hmr: {
        overlay: false,
      },
    },
  })
);

import { copyFile } from 'node:fs/promises';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    vue(),
    dts({
      rollupTypes: true,
      // 同一组具名导出，CommonJS 入口需要对应的 .d.cts 声明。
      afterBuild: () => copyFile('.output/index.d.ts', '.output/index.d.cts'),
    }),
  ],
  build: {
    outDir: '.output',
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: 'index',
      cssFileName: 'style',
    },
    rollupOptions: { external: ['vue'] },
  },
});

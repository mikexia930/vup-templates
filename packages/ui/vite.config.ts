import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [vue(), dts({ include: ['src/**/*'] })],
  build: {
    outDir: '.output',
    lib: {
      entry: { index: 'src/index.ts' },
      name: 'VupUI',
      fileName: (format, entryName) => `${entryName}.${format}.js`,
    },
    rollupOptions: {
      external: ['vue', 'element-plus'],
      output: { globals: { vue: 'Vue', 'element-plus': 'ElementPlus' } },
    },
  },
});

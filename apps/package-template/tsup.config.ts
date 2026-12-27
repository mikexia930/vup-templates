import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  outDir: '.output',
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
});

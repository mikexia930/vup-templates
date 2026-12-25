import path from 'node:path';
import { defineConfig } from 'wxt';

export default defineConfig({
  srcDir: 'src',
  modules: ['@wxt-dev/module-vue'],
  manifest: { permissions: ['storage'] },
  dev: { server: { port: 9306 } },
  vite: () => ({
    resolve: {
      alias: { '@_shared': path.resolve(__dirname, '../../_shared') },
    },
  }),
});

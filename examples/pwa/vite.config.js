import { fileURLToPath } from 'node:url';

import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

import { createDefaultPwaIcons, createVupPwaPlugin } from '@vup/pwa';

export default defineConfig({
  root: '.',
  plugins: [
    vue(),
    createVupPwaPlugin({
      appName: 'VUP PWA Example',
      shortName: 'PWA Example',
      description: 'A minimal PWA example based on @vup/pwa',
      overrides: {
        injectRegister: false,
        manifest: {
          name: 'VUP PWA Example',
          short_name: 'PWA Example',
          description: 'A minimal PWA example based on @vup/pwa',
          theme_color: '#0f172a',
          background_color: '#ffffff',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          lang: 'en-US',
          icons: createDefaultPwaIcons(),
        },
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@_shared': fileURLToPath(new URL('../../_shared', import.meta.url)),
    },
  },
  build: {
    target: 'es2015',
    minify: 'esbuild',
    sourcemap: false,
    outDir: '.output',
  },
  server: {
    host: '0.0.0.0',
    port: 9392,
    open: false,
  },
});

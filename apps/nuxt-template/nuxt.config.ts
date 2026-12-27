import { fileURLToPath } from 'node:url';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  srcDir: 'src/',
  serverDir: 'src/server',
  devServer: { port: 9303 },
  modules: ['@nuxtjs/i18n'],
  runtimeConfig: {
    public: { apiBase: '' },
  },
  i18n: {
    defaultLocale: 'en-US',
    locales: [
      { code: 'zh-CN', name: '中文', file: 'zh-CN.json' },
      { code: 'en-US', name: 'English', file: 'en-US.json' },
    ],
    langDir: 'locales/',
    strategy: 'prefix_except_default',
  },
  alias: { '@_shared': fileURLToPath(new URL('../../_shared', import.meta.url)) },
  css: ['@_shared/assets/styles/tailwind.scss'],
  vite: {
    css: { postcss: '../../postcss.config.js' },
  },
});

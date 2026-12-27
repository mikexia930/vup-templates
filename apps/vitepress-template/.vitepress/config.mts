import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';
import pkg from '../package.json';

export default defineConfig({
  title: pkg.name,
  srcDir: 'src',
  outDir: '.output',
  lang: 'zh-CN',
  head: [['link', { rel: 'icon', href: '/images/vitepress.svg' }]],
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '没有找到相关内容',
                resetButtonTitle: '清除搜索',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
              },
            },
          },
        },
      },
    },
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      description: '项目文档与使用指南',
      themeConfig: {
        nav: [
          { text: '首页', link: '/' },
          { text: '文档', link: '/docs' },
        ],
        sidebar: [{ text: '指南', items: [{ text: '快速开始', link: '/docs' }] }],
        outline: { label: '本页目录' },
        sidebarMenuLabel: '菜单',
        langMenuLabel: '切换语言',
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      description: 'Project documentation and guides',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Docs', link: '/en/docs' },
        ],
        sidebar: [{ text: 'Guide', items: [{ text: 'Quick Start', link: '/en/docs' }] }],
      },
    },
  },
  vite: {
    resolve: { alias: { '@_shared': fileURLToPath(new URL('../../../_shared', import.meta.url)) } },
    server: { port: 9302 },
  },
});

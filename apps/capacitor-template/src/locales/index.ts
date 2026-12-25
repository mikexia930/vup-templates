import { createI18n } from 'vue-i18n';
import type { DefineLocaleMessage } from 'vue-i18n';

import enUS from './common/en-US';
import zhCN from './common/zh-CN';

const messages: Record<string, DefineLocaleMessage> = {
  'en-US': { common: enUS },
  'zh-CN': { common: zhCN },
};

const modules = import.meta.glob<DefineLocaleMessage>('../modules/*/locales/{zh-CN,en-US}.ts', {
  eager: true,
  import: 'default',
});

for (const [path, translations] of Object.entries(modules)) {
  const [, name, locale] = path.match(/modules\/([^/]+)\/locales\/([^/]+)\.ts$/) ?? [];
  if (name && locale && messages[locale]) messages[locale][name] = translations;
}

export default createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'en-US',
  allowComposition: true,
  globalInjection: true,
  messages,
});

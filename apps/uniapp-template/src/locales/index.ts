import { createI18n } from 'vue-i18n';
import type { DefineLocaleMessage } from 'vue-i18n';
import zhCN from './common/zh-CN';
import enUS from './common/en-US';

const messages = { 'zh-CN': { common: zhCN }, 'en-US': { common: enUS } };

function isSupported(locale: unknown): locale is keyof typeof messages {
  return typeof locale === 'string' && Object.prototype.hasOwnProperty.call(messages, locale);
}

function getInitialLocale() {
  try {
    // #ifdef H5
    const stored = localStorage.getItem('locale');
    if (isSupported(stored)) return stored;
    // #endif

    // #ifndef H5
    const saved = uni.getStorageSync('locale');
    if (isSupported(saved)) return saved;
    // #endif
  } catch {
    // 存储不可用时仍按系统语言启动。
  }

  // #ifdef H5
  return typeof navigator !== 'undefined' && navigator.language?.startsWith('zh')
    ? 'zh-CN'
    : 'en-US';
  // #endif

  // #ifndef H5
  const language = uni.getSystemInfoSync().language || 'zh-CN';
  return language.startsWith('zh') ? 'zh-CN' : 'en-US';
  // #endif
}

const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'en-US',
  messages,
});

const modules = import.meta.glob<DefineLocaleMessage>('../modules/*/locales/*.ts', {
  eager: true,
  import: 'default',
});

for (const [path, translations] of Object.entries(modules)) {
  const [, name, locale] = path.match(/modules\/([^/]+)\/locales\/([^/]+)\.ts$/) ?? [];
  if (name && isSupported(locale)) {
    i18n.global.mergeLocaleMessage(locale, { [name]: translations });
  }
}

export function setStoredLocale(locale: string) {
  if (!isSupported(locale)) return;
  try {
    // #ifdef H5
    localStorage.setItem('locale', locale);
    // #endif
    // #ifndef H5
    uni.setStorageSync('locale', locale);
    // #endif
  } catch (error) {
    console.warn('Failed to save locale:', error);
  }
}

export function switchLanguage(locale: string) {
  if (!isSupported(locale)) return;
  i18n.global.locale.value = locale;
  setStoredLocale(locale);
}

export function getCurrentLocale() {
  return i18n.global.locale.value;
}

export default i18n;

import { createSSRApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import i18n from './locales';

export function createApp() {
  const app = createSSRApp(App);

  app.use(createPinia());
  app.use(i18n);

  // #ifdef H5
  if (typeof document !== 'undefined') {
    watchEffect(() => {
      document.documentElement.lang = i18n.global.locale.value;
    });
  }
  // #endif

  return {
    app,
  };
}

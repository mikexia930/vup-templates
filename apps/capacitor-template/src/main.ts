import { createPinia } from 'pinia';
import { createApp } from 'vue';

import '@_shared/assets/styles/tailwind.scss';
import App from './App.vue';
import i18n from './locales';
import router from './router';

async function bootstrap() {
  const locale = i18n.global.locale;
  const savedLocale = localStorage.getItem('locale');
  if (savedLocale === 'zh-CN' || savedLocale === 'en-US') locale.value = savedLocale;

  watchEffect(() => {
    document.documentElement.lang = locale.value;
    document.title = i18n.global.t('common.title');
    localStorage.setItem('locale', locale.value);
  });

  const app = createApp(App);
  app.use(i18n);
  app.use(createPinia());
  app.use(router);

  await router.isReady();
  app.mount('#app');
}

void bootstrap();

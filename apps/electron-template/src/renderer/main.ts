import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from './App.vue';
import i18n from './locales';
import router from './router';
import '@_shared/assets/styles/tailwind.scss';

const locale = i18n.global.locale;
const savedLocale = localStorage.getItem('locale');
if (savedLocale === 'zh-CN' || savedLocale === 'en-US') locale.value = savedLocale;

watchEffect(() => {
  document.documentElement.lang = locale.value;
  localStorage.setItem('locale', locale.value);
});

const app = createApp(App);
app.use(router);
app.use(i18n);
app.use(createPinia());
app.mount('#app');

import { createPinia } from 'pinia';
import { createApp } from 'vue';

import '@_shared/assets/styles/tailwind.scss';
import App from './App.vue';
import i18n from './locales';
import router from './router';

const app = createApp(App);

app.use(createPinia());
app.use(router('/'));
app.use(i18n);
watchEffect(() => {
  document.documentElement.lang = i18n.global.locale.value;
});
app.mount('#app');

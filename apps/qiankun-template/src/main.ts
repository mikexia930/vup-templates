import { addErrorHandler, registerMicroApps, start } from 'qiankun';
import App from './App.vue';
import { autoMicroApp, childAppEntry } from './micro/config';
import { autoStatus } from './micro/state';
import router from './router';

const app = createApp(App);
app.use(router);

router.isReady().then(() => {
  app.mount('#qiankun-micro-app');
  if (!childAppEntry) return;

  addErrorHandler((error) => {
    if (error.appOrParcelName === autoMicroApp.name) autoStatus.value = 'error';
    console.error(error);
  });
  registerMicroApps([
    {
      ...autoMicroApp,
      loader(loading) {
        autoStatus.value = loading ? 'loading' : 'ready';
      },
    },
  ]);
  start({ sandbox: { experimentalStyleIsolation: true }, singular: false, prefetch: false });
});

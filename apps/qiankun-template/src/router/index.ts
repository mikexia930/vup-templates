import { createRouter, createWebHistory } from 'vue-router';
import ChildApp from '@/views/ChildApp.vue';

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/auto/' },
    { path: '/auto/:pathMatch(.*)*', name: 'auto', component: ChildApp, props: { mode: 'auto' } },
    {
      path: '/manual/:pathMatch(.*)*',
      name: 'manual',
      component: ChildApp,
      props: { mode: 'manual' },
    },
  ],
});

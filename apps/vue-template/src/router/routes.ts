import type { RouteRecordRaw } from 'vue-router';
import { loadDemoPage } from '@/modules/demo';

export default [
  { path: '/', redirect: { name: 'demo-home' } },
  { path: '/demo', name: 'demo-home', component: loadDemoPage },
  { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFound.vue') },
] satisfies RouteRecordRaw[];

import type { RouteRecordRaw } from 'vue-router';
import { loadDemoPage } from '@/modules/demo';

export default [
  { path: '/', redirect: { name: 'demo-home' } },
  { path: '/demo', name: 'demo-home', component: loadDemoPage },
  { path: '/empty', name: 'empty', component: () => import('@/views/empty/Empty.vue') },
  { path: '/:pathMatch(.*)*', redirect: { name: 'empty' } },
] satisfies RouteRecordRaw[];

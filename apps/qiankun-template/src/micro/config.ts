export const childAppEntry = import.meta.env.VITE_QIANKUN_CHILD_ENTRY?.trim() ?? '';

const child = { name: 'example-qiankun', entry: childAppEntry };
export const host = 'qiankun-template';
const autoBase = '/auto/';

export const autoMicroApp = {
  ...child,
  activeRule: autoBase,
  container: '#auto-app-container',
  props: { host, baseRoute: autoBase, mode: 'auto' },
};

export const manualMicroApp = {
  ...child,
  props: { host, baseRoute: '/manual/', mode: 'manual' },
};

import { initGlobalState } from 'qiankun';
import { childAppEntry, host } from './config';

export type LoadStatus = 'loading' | 'ready' | 'error';
export const autoStatus = ref<LoadStatus>('loading');
export const childMessage = ref('');
export const signal = ref(1);

const actions = childAppEntry
  ? initGlobalState({
      appName: host,
      childReport: null,
      signal: signal.value,
      updatedAt: new Date().toLocaleTimeString(),
      userName: 'Host Admin',
    })
  : null;

actions?.onGlobalStateChange(({ childReport }) => {
  childMessage.value = childReport?.message ?? '';
});

export function broadcastHostState() {
  actions?.setGlobalState({
    signal: ++signal.value,
    updatedAt: new Date().toLocaleTimeString(),
  });
}

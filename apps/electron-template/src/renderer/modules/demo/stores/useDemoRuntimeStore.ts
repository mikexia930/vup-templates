import { getDemoRuntimeInfo } from '../api/demo';
import type { DemoRuntimeResponse } from '../api/types';
import type { RuntimeTab } from '../types/demo';

export const useDemoRuntimeStore = defineStore('electron-demo-runtime', () => {
  const activeTab = ref<RuntimeTab>('bridge');
  const counter = ref(0);
  const counterHistory = ref<number[]>([]);
  const isLoadingRuntime = ref(false);
  const runtimeFailed = ref(false);
  const runtimeInfo = ref<DemoRuntimeResponse | null>(null);

  function setActiveTab(tab: RuntimeTab) {
    activeTab.value = tab;
  }

  function updateCounter(delta: number) {
    counter.value += delta;
    counterHistory.value = [counter.value, ...counterHistory.value].slice(0, 5);
  }

  function resetCounter() {
    counter.value = 0;
    counterHistory.value = [];
  }

  async function loadRuntimeInfo() {
    isLoadingRuntime.value = true;
    runtimeFailed.value = false;
    try {
      runtimeInfo.value = await getDemoRuntimeInfo();
    } catch {
      runtimeInfo.value = null;
      runtimeFailed.value = true;
    } finally {
      isLoadingRuntime.value = false;
    }
  }

  return {
    activeTab,
    counter,
    counterHistory,
    isLoadingRuntime,
    runtimeFailed,
    runtimeInfo,
    loadRuntimeInfo,
    resetCounter,
    setActiveTab,
    updateCounter,
  };
});

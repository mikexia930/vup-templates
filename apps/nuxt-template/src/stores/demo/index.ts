export type DemoRuntimeTab = 'i18n' | 'state' | 'http';

export const useDemoRuntimeStore = defineStore('demo-runtime', () => {
  const activeTab = ref<DemoRuntimeTab>('http');
  const counter = ref(0);
  const counterHistory = ref<string[]>([]);

  function setActiveTab(tab: DemoRuntimeTab) {
    activeTab.value = tab;
  }

  function updateCounter(delta: number) {
    counter.value += delta;
    counterHistory.value = [`${delta > 0 ? '+' : ''}${delta}`, ...counterHistory.value].slice(0, 5);
  }

  function resetCounter() {
    counter.value = 0;
    counterHistory.value = [];
  }

  return { activeTab, counter, counterHistory, resetCounter, setActiveTab, updateCounter };
});

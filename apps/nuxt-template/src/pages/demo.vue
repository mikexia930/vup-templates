<script setup lang="ts">
import { useDemoRuntimeStore } from '~/stores/demo';

const demoRuntimeStore = useDemoRuntimeStore();
const { t } = useI18n();

useHead({ title: () => t('demo.title') });
</script>

<template>
  <main id="top" class="bg-neutral-1 text-neutral-9 min-h-screen">
    <DemoNav />
    <DemoHero />
    <DemoQuickStart />
    <DemoFeatures />
    <DemoStructure />
    <DemoRuntime
      :active-tab="demoRuntimeStore.activeTab"
      :counter="demoRuntimeStore.counter"
      :counter-history="demoRuntimeStore.counterHistory"
      @reset-counter="demoRuntimeStore.resetCounter"
      @set-active-tab="demoRuntimeStore.setActiveTab"
      @update-counter="demoRuntimeStore.updateCounter"
    />
  </main>
</template>

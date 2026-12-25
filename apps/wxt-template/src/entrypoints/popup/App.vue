<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { browser } from 'wxt/browser';
import { getPopupTitle } from '@/common/extension-state';

const { name, version } = browser.runtime.getManifest();
const title = ref('');
const error = ref('');

onMounted(async () => {
  try {
    title.value = await getPopupTitle();
  } catch {
    error.value = '读取标题失败，请重新打开弹窗。';
  }
});

async function openOptions() {
  try {
    await browser.runtime.openOptionsPage();
  } catch {
    error.value = '无法打开设置，请稍后重试。';
  }
}
</script>

<template>
  <main class="w-80 bg-white p-5 text-slate-900">
    <header class="flex items-center gap-3">
      <img src="/icon/48.png" class="size-10" alt="" />
      <div class="min-w-0">
        <h1 class="text-lg font-semibold wrap-anywhere">{{ title || name }}</h1>
        <p class="text-sm text-slate-500">v{{ version }}</p>
      </div>
    </header>
    <p v-if="error" role="alert" class="mt-3 text-sm text-red-700">{{ error }}</p>
    <button
      type="button"
      class="bg-primary-5 hover:bg-primary-6 mt-5 w-full cursor-pointer rounded-lg py-2 text-sm font-medium text-white"
      @click="openOptions"
    >
      打开设置
    </button>
  </main>
</template>

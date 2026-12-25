<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { browser } from 'wxt/browser';
import { getFeatureEnabled, setFeatureEnabled } from '@/common/extension-state';

const isFeatureEnabled = ref<boolean>();
const saving = ref(false);
const error = ref('');

async function openNewTab() {
  await browser.tabs.create({ url: browser.runtime.getURL('/newtab.html') });
}

async function openOptions() {
  await browser.runtime.openOptionsPage();
}

async function toggleFeature() {
  if (isFeatureEnabled.value === undefined || saving.value) return;
  const next = !isFeatureEnabled.value;
  saving.value = true;
  error.value = '';
  try {
    await setFeatureEnabled(next);
    isFeatureEnabled.value = next;
  } catch {
    error.value = 'Could not save the setting. Try again.';
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  try {
    isFeatureEnabled.value = await getFeatureEnabled();
  } catch {
    error.value = 'Could not load the setting. Reopen the popup to retry.';
  }
});
</script>

<template>
  <main class="bg-neutral-1 text-neutral-9 w-[360px] p-[18px]">
    <header class="flex items-center gap-[12px]">
      <span
        class="bg-primary-5 grid size-[36px] place-items-center rounded-md text-sm font-bold text-white"
        >W</span
      >
      <div>
        <h1 class="leading-sm text-[18px] font-extrabold">WXT Template</h1>
        <p class="text-neutral-6 text-sm">Popup entrypoint</p>
      </div>
    </header>

    <section class="border-neutral-3 mt-[18px] rounded-md border bg-white p-[14px]">
      <div class="flex items-center justify-between gap-[16px]">
        <div>
          <h2 class="text-neutral-9 text-sm font-bold">Feature flag</h2>
          <p class="leading-lg text-neutral-6 mt-[4px] text-xs">
            Demo value stored on this device.
          </p>
        </div>
        <button
          class="border-primary-5 text-primary-6 hover:bg-primary-0 inline-flex min-h-[34px] cursor-pointer items-center justify-center rounded-md border px-[12px] text-xs font-bold transition"
          type="button"
          :disabled="isFeatureEnabled === undefined || saving"
          @click="toggleFeature"
        >
          {{ isFeatureEnabled === undefined ? '—' : isFeatureEnabled ? 'Enabled' : 'Disabled' }}
        </button>
      </div>
      <p v-if="error" role="alert" class="mt-2 text-xs text-red-700">{{ error }}</p>
    </section>

    <div class="mt-[14px] grid grid-cols-2 gap-[10px]">
      <button
        class="bg-primary-5 hover:bg-primary-6 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-md border-0 px-[14px] text-sm font-bold text-white transition"
        type="button"
        @click="openNewTab"
      >
        New Tab
      </button>
      <button
        class="border-neutral-3 text-neutral-9 hover:border-primary-2 hover:text-primary-6 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-md border bg-white px-[14px] text-sm font-bold transition"
        type="button"
        @click="openOptions"
      >
        Options
      </button>
    </div>
  </main>
</template>

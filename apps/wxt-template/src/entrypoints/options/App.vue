<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { ExtensionSettings } from '@/common/extension-state';
import {
  defaultSettings,
  getExtensionSettings,
  saveExtensionSettings,
} from '@/common/extension-state';

const settings = ref<ExtensionSettings>();
const saving = ref(false);
const saved = ref(false);
const error = ref('');

function clearStatus() {
  saved.value = false;
  error.value = '';
}

async function saveSettings(next: ExtensionSettings) {
  if (saving.value) return;
  clearStatus();
  saving.value = true;
  try {
    await saveExtensionSettings(next);
    settings.value = { ...next };
    saved.value = true;
  } catch {
    error.value = 'Could not save settings. Try again.';
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  try {
    settings.value = await getExtensionSettings();
  } catch {
    error.value = 'Could not load settings. Reload this page to retry.';
  }
});
</script>

<template>
  <main class="bg-neutral-1 text-neutral-9 min-h-screen px-[24px] py-[48px]">
    <section class="mx-auto w-[min(720px,100%)]">
      <header>
        <p class="text-primary-6 text-sm font-bold">Options entrypoint</p>
        <h1 class="leading-sm mt-[6px] text-[32px] font-extrabold">Extension Settings</h1>
        <p class="leading-lg text-neutral-6 mt-[10px] text-[16px]">
          These examples save preferences on this device. They do not send notifications or change
          the extension badge.
        </p>
      </header>

      <fieldset
        v-if="settings"
        :disabled="saving"
        @change="clearStatus"
        class="border-neutral-3 mt-[24px] rounded-xl border bg-white p-[22px] shadow-sm"
      >
        <label class="border-neutral-3 flex items-start gap-[12px] border-b pb-[16px]">
          <input v-model="settings.enableNotifications" class="mt-[4px]" type="checkbox" />
          <strong class="text-neutral-9 block text-sm">Enable notifications</strong>
        </label>

        <label class="mt-[16px] flex items-start gap-[12px]">
          <input v-model="settings.enableBadge" class="mt-[4px]" type="checkbox" />
          <strong class="text-neutral-9 block text-sm">Enable badge</strong>
        </label>

        <div class="mt-[24px] flex flex-wrap items-center gap-[10px]">
          <button
            class="bg-primary-5 hover:bg-primary-6 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-md border-0 px-[16px] text-sm font-bold text-white transition"
            type="button"
            @click="saveSettings(settings)"
          >
            Save
          </button>
          <button
            class="border-neutral-3 text-neutral-9 hover:border-primary-2 hover:text-primary-6 inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-md border bg-white px-[16px] text-sm font-bold transition"
            type="button"
            @click="saveSettings(defaultSettings)"
          >
            Reset
          </button>
          <span v-if="saving" role="status" class="text-sm">Saving…</span>
          <span v-else-if="saved" role="status" class="text-success-6 text-sm font-semibold"
            >Saved</span
          >
        </div>
      </fieldset>
      <p v-if="error" role="alert" class="mt-3 text-sm text-red-700">{{ error }}</p>
    </section>
  </main>
</template>

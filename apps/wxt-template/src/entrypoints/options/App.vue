<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { browser } from 'wxt/browser';
import { getPopupTitle, savePopupTitle } from '@/common/extension-state';

const { name } = browser.runtime.getManifest();
const title = ref<string>();
const saving = ref(false);
const saved = ref(false);
const error = ref('');

function clearStatus() {
  saved.value = false;
  error.value = '';
}

onMounted(async () => {
  try {
    title.value = await getPopupTitle();
  } catch {
    error.value = '读取设置失败，请刷新后重试。';
  }
});

async function saveSettings() {
  if (saving.value || title.value === undefined) return;
  clearStatus();
  saving.value = true;
  try {
    title.value = await savePopupTitle(title.value);
    saved.value = true;
  } catch {
    error.value = '保存失败，请重试。';
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <main class="mx-auto max-w-lg px-5 py-8 text-slate-900">
    <h1 class="mb-6 text-xl font-semibold">扩展设置</h1>
    <form v-if="title !== undefined" @submit.prevent="saveSettings">
      <label for="title" class="block text-sm font-medium">弹窗标题</label>
      <input
        id="title"
        v-model="title"
        type="text"
        :placeholder="name"
        :disabled="saving"
        class="focus:border-primary-5 mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-base"
        @input="clearStatus"
      />
      <p class="mt-2 text-sm text-slate-600">留空保存可恢复扩展名。重新打开弹窗后生效。</p>
      <div class="mt-5 flex items-center gap-3">
        <button
          type="submit"
          class="bg-primary-5 hover:bg-primary-6 cursor-pointer rounded-lg px-5 py-2 text-sm font-medium text-white disabled:opacity-60"
          :disabled="saving"
        >
          {{ saving ? '保存中…' : '保存' }}
        </button>
        <span v-if="saved" role="status" class="text-sm text-emerald-700">已保存</span>
      </div>
    </form>
    <p v-if="error" role="alert" class="mt-3 text-sm text-red-700">{{ error }}</p>
  </main>
</template>

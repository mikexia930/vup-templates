<script setup lang="ts">
import type { ElectronRuntimeInfo } from '@/types/electron';
import { getDemoRuntimeInfo } from '../api/demo';

const { t, locale } = useI18n();
const info = ref<ElectronRuntimeInfo>();
const loading = ref(true);
const labels = computed(() => ({
  appVersion: t('demo.appVersion'),
  platform: t('demo.platform'),
  electron: 'Electron',
  chrome: 'Chromium',
  node: 'Node.js',
}));

async function loadRuntimeInfo() {
  loading.value = true;
  try {
    info.value = await getDemoRuntimeInfo();
  } catch {
    info.value = undefined;
  } finally {
    loading.value = false;
  }
}

onMounted(loadRuntimeInfo);
</script>

<template>
  <main class="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:py-9">
    <div class="mx-auto max-w-xl">
      <header class="mb-6 flex items-center justify-between">
        <div class="flex items-center gap-2 text-xl font-bold tracking-tight">
          <svg viewBox="0 0 32 28" class="size-7" aria-hidden="true">
            <path fill="currentColor" class="text-primary-5" d="M0 2h9l7 12 7-12h9L18 26h-4z" />
            <path fill="currentColor" class="text-primary-8" d="M9 2h7l3.5 6-3.5 6z" />
          </svg>
          VUP
        </div>
        <button
          type="button"
          class="hover:text-primary-6 flex cursor-pointer items-center gap-2 py-2 text-sm font-medium text-slate-600"
          @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'"
        >
          <svg
            viewBox="0 0 24 24"
            class="size-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <ellipse cx="12" cy="12" rx="4" ry="10" />
            <path d="M2 12h20" />
          </svg>
          {{ locale === 'zh-CN' ? 'English' : '中文' }}
        </button>
      </header>

      <section class="rounded-2xl border border-slate-200 bg-white px-5 shadow-sm sm:px-8">
        <div
          class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 py-5"
        >
          <h1 class="text-xl font-semibold">{{ t('demo.title') }}</h1>
          <button
            type="button"
            class="bg-primary-5 hover:bg-primary-6 flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white disabled:cursor-wait disabled:opacity-60"
            :disabled="loading"
            @click="loadRuntimeInfo"
          >
            <svg
              viewBox="0 0 24 24"
              class="size-4"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6" />
            </svg>
            {{ loading ? t('demo.loading') : info ? t('demo.refresh') : t('demo.retry') }}
          </button>
        </div>
        <dl v-if="info" class="divide-y divide-slate-100 py-2">
          <div
            v-for="(label, key) in labels"
            :key="key"
            class="flex flex-wrap items-center justify-between gap-2 py-3.5"
          >
            <dt class="text-slate-600">{{ label }}</dt>
            <dd class="font-mono text-sm font-medium">{{ info[key] }}</dd>
          </div>
        </dl>
        <p v-else-if="!loading" role="alert" class="py-12 text-center text-slate-600">
          {{ t('demo.error') }}
        </p>
      </section>
    </div>
  </main>
</template>

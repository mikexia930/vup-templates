<script setup lang="ts">
import { Capacitor } from '@capacitor/core';

const { t, locale } = useI18n();
const platform = Capacitor.getPlatform();
const platforms: Record<string, string> = { web: 'Web', ios: 'iOS', android: 'Android' };
const isNative = Capacitor.isNativePlatform();

function readViewport() {
  return `${window.innerWidth} × ${window.innerHeight} px`;
}

const viewport = ref(readViewport());
function updateViewport() {
  viewport.value = readViewport();
}

onMounted(() => window.addEventListener('resize', updateViewport));
onUnmounted(() => window.removeEventListener('resize', updateViewport));
</script>

<template>
  <main class="demo min-h-dvh bg-slate-50 text-slate-900">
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
          class="hover:text-primary-6 flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-slate-600"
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
        <h1 class="flex items-center gap-3 border-b border-slate-200 py-5 text-xl font-semibold">
          <img src="../assets/capacitor.svg" class="size-7" alt="" />
          {{ t('demo.title') }}
        </h1>
        <dl class="divide-y divide-slate-100 py-2">
          <div class="flex flex-wrap justify-between gap-2 py-4">
            <dt class="text-slate-600">{{ t('demo.platform') }}</dt>
            <dd class="font-medium">{{ platforms[platform] ?? platform }}</dd>
          </div>
          <div class="flex flex-wrap justify-between gap-2 py-4">
            <dt class="text-slate-600">{{ t('demo.runtime') }}</dt>
            <dd class="font-medium">{{ isNative ? t('demo.native') : t('demo.browser') }}</dd>
          </div>
          <div class="flex flex-wrap justify-between gap-2 py-4">
            <dt class="text-slate-600">{{ t('demo.viewport') }}</dt>
            <dd class="font-medium tabular-nums">{{ viewport }}</dd>
          </div>
        </dl>
      </section>
    </div>
  </main>
</template>

<style scoped>
.demo {
  padding: calc(1rem + env(safe-area-inset-top, 0px)) calc(1rem + env(safe-area-inset-right, 0px))
    calc(1rem + env(safe-area-inset-bottom, 0px)) calc(1rem + env(safe-area-inset-left, 0px));
}
</style>

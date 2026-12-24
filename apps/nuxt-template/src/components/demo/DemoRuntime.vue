<script setup lang="ts">
import { useDemoTasks } from '~/api/demo';
import type { DemoRuntimeTab } from '~/stores/demo';

const props = defineProps<{
  activeTab: DemoRuntimeTab;
  counter: number;
  counterHistory: string[];
}>();

const emit = defineEmits<{
  resetCounter: [];
  setActiveTab: [tab: DemoRuntimeTab];
  updateCounter: [delta: number];
}>();

const { locale, setLocale, t } = useI18n();
const { data: tasks, status, refresh } = await useDemoTasks();

const runtimeTabs = [
  { key: 'i18n', symbol: '◎', value: 'i18n' },
  { key: 'state', symbol: '↻', value: 'state' },
  { key: 'http', symbol: '↔', value: 'http' },
] as const;

const historyText = computed(
  () => props.counterHistory.join(', ') || t('demo.runtime.counter.none')
);

function getTabClass(tab: DemoRuntimeTab) {
  const baseClass =
    'flex cursor-pointer items-center gap-[8px] whitespace-nowrap border-0 border-b-2 bg-transparent px-[22px] py-[15px] text-sm font-bold';

  if (props.activeTab === tab) {
    return `${baseClass} border-primary-5 bg-white text-primary-6`;
  }

  return `${baseClass} border-transparent text-neutral-6 hover:text-neutral-9`;
}

function getLanguageButtonClass(language: string) {
  const baseClass = 'cursor-pointer rounded-sm border-0 px-[16px] py-[7px] text-sm font-bold';

  if (locale.value === language) {
    return `${baseClass} bg-primary-5 text-white`;
  }

  return `${baseClass} bg-transparent text-neutral-6 hover:text-neutral-9`;
}
</script>

<template>
  <section id="runtime" class="bg-neutral-2 py-[76px]">
    <div class="mx-auto w-[min(1120px,calc(100%_-_48px))] max-[680px]:w-[calc(100%_-_32px)]">
      <DemoSectionTitle
        :description="t('demo.runtime.description')"
        :title="t('demo.runtime.title')"
      />

      <div class="border-neutral-3 overflow-hidden rounded-xl border bg-white">
        <div class="border-neutral-3 bg-neutral-1 flex overflow-x-auto border-b">
          <button
            v-for="tab in runtimeTabs"
            :key="tab.value"
            type="button"
            :class="getTabClass(tab.value)"
            @click="emit('setActiveTab', tab.value)"
          >
            <span>{{ tab.symbol }}</span>
            {{ t(`demo.runtime.tabs.${tab.key}`) }}
          </button>
        </div>

        <div class="min-h-[220px] p-[28px]">
          <div v-if="activeTab === 'i18n'" class="grid content-start gap-[16px]">
            <div
              class="border-neutral-3 bg-neutral-1 inline-flex w-fit gap-[4px] rounded-md border p-[4px]"
            >
              <button
                type="button"
                :class="getLanguageButtonClass('zh-CN')"
                :aria-pressed="locale === 'zh-CN'"
                @click="setLocale('zh-CN')"
              >
                中文
              </button>
              <button
                type="button"
                :class="getLanguageButtonClass('en-US')"
                :aria-pressed="locale === 'en-US'"
                @click="setLocale('en-US')"
              >
                English
              </button>
            </div>
            <h3 class="text-neutral-9 text-xl font-extrabold">
              {{ t('demo.runtime.i18n.heading') }}
            </h3>
            <p class="text-md text-neutral-6">{{ t('demo.runtime.i18n.description') }}</p>
            <small class="text-neutral-6 text-sm">{{ t('demo.runtime.i18n.current') }}</small>
          </div>

          <div v-else-if="activeTab === 'state'" class="flex flex-wrap items-center gap-[14px]">
            <button
              class="border-neutral-3 text-neutral-9 hover:border-primary-3 hover:text-primary-6 grid size-[44px] cursor-pointer place-items-center rounded-md border bg-white text-[24px] transition"
              type="button"
              @click="emit('updateCounter', -1)"
            >
              -
            </button>
            <strong
              class="text-primary-6 min-w-[76px] text-center font-mono text-[48px] leading-none"
            >
              {{ counter }}
            </strong>
            <button
              class="border-neutral-3 text-neutral-9 hover:border-primary-3 hover:text-primary-6 grid size-[44px] cursor-pointer place-items-center rounded-md border bg-white text-[24px] transition"
              type="button"
              @click="emit('updateCounter', 1)"
            >
              +
            </button>
            <button
              class="border-neutral-3 text-neutral-6 hover:border-primary-3 hover:text-primary-6 h-[36px] cursor-pointer rounded-md border bg-white px-[14px] text-sm font-bold transition"
              type="button"
              @click="emit('resetCounter')"
            >
              {{ t('demo.runtime.counter.reset') }}
            </button>
            <p class="text-neutral-6 basis-full text-sm">
              {{ t('demo.runtime.counter.history', { history: historyText }) }}
            </p>
          </div>

          <div v-else class="grid content-start gap-[16px]">
            <p v-if="status === 'pending'">{{ t('demo.runtime.http.loading') }}</p>
            <div v-else-if="status === 'error'" role="alert">
              <p>{{ t('demo.runtime.http.error') }}</p>
              <button
                type="button"
                class="text-primary-6 cursor-pointer underline"
                @click="refresh()"
              >
                {{ t('demo.runtime.http.retry') }}
              </button>
            </div>
            <p v-else-if="!tasks?.length">{{ t('demo.runtime.http.empty') }}</p>
            <div v-else class="grid gap-[10px]">
              <article
                v-for="task in tasks"
                :key="task.id"
                class="border-neutral-3 bg-neutral-1 rounded-md border px-[14px] py-[12px]"
              >
                <h4 class="text-neutral-9 text-sm font-bold">{{ task.title }}</h4>
                <p class="leading-md text-neutral-6 mt-[4px] text-xs">{{ task.summary }}</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

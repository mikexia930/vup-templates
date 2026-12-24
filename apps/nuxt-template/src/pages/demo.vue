<script setup lang="ts">
import { useDemoTasks } from '~/api/demo';

const { t, locale, setLocale } = useI18n();
useHead({ title: () => t('demo.title') });

const { data, status, error, refresh } = await useDemoTasks();
const filters = ['all', 'pending', 'done'] as const;

// 中英文路由共用本次操作，不修改服务端返回的任务。
const filter = useState<(typeof filters)[number]>('demo-filter', () => 'all');
const changes = useState<Record<number, boolean>>('demo-changes', () => ({}));
const tasks = computed(() =>
  (data.value ?? []).map((task) => ({
    ...task,
    done: changes.value[task.id] ?? task.status === 'done',
  }))
);
const completed = computed(() => tasks.value.filter((task) => task.done).length);
const visibleTasks = computed(() => {
  if (filter.value === 'all') return tasks.value;
  return tasks.value.filter((task) => (filter.value === 'done' ? task.done : !task.done));
});
</script>

<template>
  <main class="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:py-16">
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
          @click="setLocale(locale === 'zh-CN' ? 'en-US' : 'zh-CN')"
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
        <div class="flex flex-wrap items-center justify-between gap-2 pt-7">
          <h1 class="text-2xl font-semibold">{{ t('demo.title') }}</h1>
          <span v-if="tasks.length" class="text-sm text-slate-600 tabular-nums" aria-live="polite">
            {{ t('demo.progress', { done: completed, total: tasks.length }) }}
          </span>
        </div>
        <div v-if="tasks.length" class="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            class="bg-primary-5 h-full rounded-full transition-all"
            :style="{ width: `${(completed / tasks.length) * 100}%` }"
          ></div>
        </div>

        <p v-if="status === 'pending'" class="py-12 text-center text-slate-500">
          {{ t('demo.loading') }}
        </p>
        <div v-else-if="error" role="alert" class="py-12 text-center">
          <p>{{ t('demo.error') }}</p>
          <button
            type="button"
            class="text-primary-6 mt-3 cursor-pointer underline"
            @click="refresh()"
          >
            {{ t('demo.retry') }}
          </button>
        </div>
        <template v-else>
          <div class="mt-5 flex gap-6 border-b border-slate-200">
            <button
              v-for="item in filters"
              :key="item"
              type="button"
              class="hover:text-primary-6 aria-pressed:border-primary-5 aria-pressed:text-primary-6 cursor-pointer border-b-2 border-transparent py-3 text-sm font-medium text-slate-600"
              :aria-pressed="filter === item"
              @click="filter = item"
            >
              {{ t(`demo.filters.${item}`) }}
            </button>
          </div>
          <ul v-if="visibleTasks.length" class="divide-y divide-slate-100 py-2">
            <li v-for="task in visibleTasks" :key="task.id">
              <label class="flex cursor-pointer items-center gap-3 py-4">
                <input
                  :checked="task.done"
                  @change="changes[task.id] = !task.done"
                  type="checkbox"
                  class="accent-primary-6 size-5 shrink-0 cursor-pointer"
                />
                <span :class="{ 'text-slate-500 line-through': task.done }">
                  {{ task.title }}
                </span>
              </label>
            </li>
          </ul>
          <p v-else class="py-12 text-center text-slate-500">{{ t('demo.empty') }}</p>
        </template>
      </section>
    </div>
  </main>
</template>

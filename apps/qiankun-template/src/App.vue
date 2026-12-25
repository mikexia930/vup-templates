<script setup lang="ts">
import { childAppEntry } from './micro/config';
</script>

<template>
  <main class="bg-neutral-1 text-neutral-9 min-h-screen px-4 py-8">
    <div class="mx-auto max-w-5xl">
      <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 class="text-xl font-bold">Qiankun 基座</h1>
        <nav class="text-neutral-6 flex gap-5 text-sm font-medium">
          <RouterLink to="/auto/" active-class="text-primary-6">自动加载</RouterLink>
          <RouterLink to="/manual/" active-class="text-primary-6">手动加载</RouterLink>
        </nav>
      </header>
      <section class="border-neutral-3 rounded-xl border bg-white p-5">
        <RouterView v-if="childAppEntry" :key="$route.name ?? $route.path" />
        <template v-else>
          <h2 class="font-bold">
            基座已独立运行 · {{ $route.name === 'manual' ? '手动加载' : '自动加载' }}
          </h2>
          <p class="text-neutral-6 mt-2 text-sm">
            在当前应用的 <code>.env.local</code> 中设置子应用入口，重启开发服务后即可联调。
          </p>
          <code class="bg-neutral-1 mt-4 block rounded-md p-3 text-sm break-all">
            VITE_QIANKUN_CHILD_ENTRY=http://localhost:9393
          </code>
        </template>
      </section>
    </div>
  </main>
</template>

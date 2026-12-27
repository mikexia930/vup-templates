<script setup lang="ts">
import { loadMicroApp } from 'qiankun';
import type { MicroApp } from 'qiankun';
import { manualMicroApp } from '@/micro/config';
import { autoStatus, broadcastHostState, childMessage, signal } from '@/micro/state';
import type { LoadStatus } from '@/micro/state';

const { mode } = defineProps<{ mode: 'auto' | 'manual' }>();
const status = mode === 'auto' ? autoStatus : ref<LoadStatus>('loading');
const container = ref<HTMLElement>();
let child: MicroApp | undefined;

onMounted(async () => {
  if (mode !== 'manual') return;
  // 直接打开手动页时，等基座完成 start() 再挂载。
  await nextTick();
  if (!container.value) return;
  try {
    child = loadMicroApp({ ...manualMicroApp, container: container.value });
    // single-spa 分别暴露三个 Promise，入口失败时它们都会拒绝。
    await Promise.all([child.loadPromise, child.bootstrapPromise, child.mountPromise]);
    status.value = 'ready';
  } catch (error) {
    status.value = 'error';
    console.error(error);
  }
});

// 两种模式共用一个子应用。先完成当前挂载，再切换，避免并发启动。
onBeforeRouteLeave(async () => {
  if (status.value === 'loading') {
    await new Promise<void>((resolve) => {
      watch(status, () => resolve(), { once: true });
    });
  }
  // 在基座改变 URL 前卸载，避免手动页的子路由收到下一页的地址。
  const current = child;
  child = undefined;
  await current?.unmount().catch(console.error);
});
</script>

<template>
  <p v-if="status === 'loading'" role="status">正在加载子应用…</p>
  <p v-else-if="status === 'error'" role="alert">
    子应用加载失败，请检查入口地址和服务后刷新页面。
  </p>
  <div v-else class="mb-4 flex flex-wrap items-center gap-4">
    <button
      type="button"
      class="bg-primary-5 hover:bg-primary-6 cursor-pointer rounded-md px-4 py-2 text-sm text-white"
      @click="broadcastHostState"
    >
      广播状态 #{{ signal }}
    </button>
    <p v-if="childMessage" class="text-neutral-6 text-sm">最近上报 · {{ childMessage }}</p>
  </div>
  <div :id="`${mode}-app-container`" ref="container" class="overflow-hidden rounded-lg"></div>
</template>

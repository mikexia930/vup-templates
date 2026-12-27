<script setup lang="ts">
import { ref, shallowRef } from 'vue';
import { activateWaitingVupPwa, registerVupPwa } from '@vup/pwa/runtime';

const offlineReady = ref(false);
const update = shallowRef<ServiceWorkerRegistration>();
const failed = ref(false);

void registerVupPwa({
  onOfflineReady() {
    offlineReady.value = true;
  },
  onNeedRefresh(registration) {
    update.value = registration;
  },
  onRegisterError(error) {
    failed.value = true;
    console.error(error);
  },
});
</script>

<template>
  <aside class="fixed inset-x-0 top-0 p-4 text-center" role="status">
    <button v-if="update" type="button" class="underline" @click="activateWaitingVupPwa(update)">
      New version available. Reload now
    </button>
    <span v-else-if="failed">Offline setup failed. Check the console.</span>
    <span v-else-if="offlineReady">Ready to use offline</span>
  </aside>
  <router-view />
</template>

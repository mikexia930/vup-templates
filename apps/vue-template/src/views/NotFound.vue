<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <main class="grid min-h-screen place-content-center gap-4 bg-slate-50 text-center">
    <p class="text-primary-6 text-sm font-bold">404</p>
    <h1 class="text-2xl font-semibold text-slate-900">{{ t('common.notFound') }}</h1>
    <RouterLink to="/" class="text-primary-6 hover:underline">{{
      t('common.backHome')
    }}</RouterLink>
  </main>
</template>

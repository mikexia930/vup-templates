<script setup lang="ts">
import { RichEditor } from '@vup/richeditor';

const content = ref('');

async function loadArticle() {
  content.value = await Promise.resolve('<p>First article</p>');
}
</script>

<template>
  <div class="grid gap-4">
    <!-- 鼠标操作时保留编辑器焦点，模拟异步回填时仍在编辑的场景。 -->
    <div class="flex gap-4" @mousedown.prevent>
      <button type="button" @click="loadArticle">Load article</button>
      <button type="button" @click="content = '<p>Second article</p>'">Switch article</button>
      <button type="button" @click="content = ''">Clear</button>
    </div>
    <RichEditor v-model="content" />
    <output>{{ content }}</output>
  </div>
</template>

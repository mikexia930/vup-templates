<script setup lang="ts">
import type { IDomEditor } from '@wangeditor/editor';
import type { Component } from 'vue';
import { nextTick, onBeforeUnmount, onMounted, shallowRef, watch } from 'vue';

import { EditorMode } from './types';
import '@wangeditor/editor/dist/css/style.css';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    mode?: `${EditorMode}`;
    excludeKeys?: string[];
  }>(),
  {
    mode: EditorMode.DEFAULT,
    excludeKeys: () => [],
  }
);
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const components = shallowRef<{ Editor: Component; Toolbar: Component }>();
const editor = shallowRef<IDomEditor>();
let disposed = false;

onMounted(async () => {
  // WangEditor 依赖浏览器环境，且 Vue 适配包的 exports 未暴露类型声明。
  // @ts-expect-error @wangeditor/editor-for-vue 5.1.12
  const binding = await import('@wangeditor/editor-for-vue');
  if (!disposed) components.value = binding;
});

function handleCreated(instance: IDomEditor) {
  if (disposed) instance.destroy();
  else editor.value = instance;
}

// WangEditor 会在 setHtml 后恢复旧选区。仅在外部换文时先失焦，等新内容渲染后定位到文末。
watch(
  () => props.modelValue,
  async (html) => {
    const instance = editor.value;
    if (!instance?.isFocused() || html === instance.getHtml()) return;
    instance.blur();
    await nextTick();
    if (!disposed) instance.focus(true);
  }
);

function handleUpdate(html: string) {
  if (disposed || html === props.modelValue) return;
  // 清空时编辑器会保留一个空段落，避免把它重新写进已清空的表单。
  if (!props.modelValue && editor.value?.isEmpty()) return;
  emit('update:modelValue', html);
}

onBeforeUnmount(() => {
  disposed = true;
  editor.value?.destroy();
  editor.value = undefined;
});
</script>

<template>
  <div v-if="components">
    <components.Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editor"
      :default-config="{ excludeKeys }"
      :mode="mode"
    />
    <components.Editor
      :model-value="modelValue"
      :mode="mode"
      @on-created="handleCreated"
      @update:model-value="handleUpdate"
    />
  </div>
</template>

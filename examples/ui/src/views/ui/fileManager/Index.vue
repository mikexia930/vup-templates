<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { VButton } from '@vup/ui/components';
import { EFileType, VFileModal } from '@vup/ui/file-manager';
import type { IFileSelectItem } from '@vup/ui/file-manager';

const modal = ref<InstanceType<typeof VFileModal>>();
const selected = ref<IFileSelectItem[]>([]);
const page = ref(1);
const size = 2;
let nextId = 1;

// 仅在浏览器内演示，不向服务器发送文件。
function localFile(file: File): IFileSelectItem {
  return {
    id: nextId++,
    name: file.name,
    originalName: file.name,
    path: URL.createObjectURL(file),
    size: file.size,
    suffix: 'txt',
    uploadType: EFileType.FILE,
  };
}

const files = ref(
  ['notes.txt', 'plan.txt', 'review.txt'].map((name) =>
    localFile(new File([name], name, { type: 'text/plain' }))
  )
);
const list = computed(() => files.value.slice((page.value - 1) * size, page.value * size));

function upload({ file }: { file: File }) {
  files.value.unshift(localFile(file));
  page.value = 1;
}

function remove(file: IFileSelectItem) {
  URL.revokeObjectURL(file.path);
  files.value = files.value.filter((item) => item.id !== file.id);
  selected.value = selected.value.filter((item) => item.id !== file.id);
  if (!list.value.length && page.value > 1) page.value--;
}

onUnmounted(() => files.value.forEach((file) => URL.revokeObjectURL(file.path)));
</script>

<template>
  <div class="grid justify-items-start gap-3">
    <VButton @click="modal?.open()">选择文件</VButton>
    <p>已选择 {{ selected[0]?.originalName ?? '无' }}</p>
    <p>仅供本地演示，刷新后文件和选择会重置。</p>
  </div>
  <VFileModal
    ref="modal"
    :type="EFileType.FILE"
    :suffixes="['.txt']"
    :selected="selected"
    :list="list"
    :pagination="{ total: files.length, size, page }"
    @selected="selected = $event"
    @page-change="page = $event"
    @upload="upload"
    @delete="remove"
  />
</template>

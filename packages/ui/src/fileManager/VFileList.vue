<script setup lang="ts">
import { ref, computed, watch, shallowRef } from 'vue';
import { EFileType } from './types';
import type { IFileSelectItem, VFileProps } from './types';
import type { UploadProps, UploadRawFile, UploadRequestOptions } from 'element-plus';
import { ElMessage } from 'element-plus';
import { Document, VideoPlay, Search } from '@element-plus/icons-vue';
import {
  VImage,
  VInput,
  VPagination,
  VButton,
  VTooltip,
  VPopconfirm,
  VIcon,
  VEmpty,
  VUpload,
} from '../components';

const props = withDefaults(defineProps<VFileProps>(), {
  limit: 1,
});

const emit = defineEmits(['upload', 'select', 'deselect', 'delete', 'pageChange']);

// 弹窗确认前保留选择草稿，避免直接修改父级传入的数组。
const selection = shallowRef<IFileSelectItem[]>([]);
watch(
  () => [props.selected, props.limit] as const,
  () => {
    selection.value = props.selected.slice(0, Math.max(0, props.limit));
  },
  { immediate: true, deep: true }
);

const keyword = ref('');
const visibleFiles = computed(() => {
  const query = keyword.value.trim().toLowerCase();
  return props.list.filter((item) => item.originalName.toLowerCase().includes(query));
});

const uploadRef = ref();
const handleExceed: UploadProps['onExceed'] = (files) => {
  uploadRef.value!.clearFiles();
  const file = files[0] as UploadRawFile;
  uploadRef.value!.handleStart(file);
};
const handleUpload = async (options: UploadRequestOptions) => {
  emit('upload', { file: options.file });
};

const handleSelect = (item: IFileSelectItem) => {
  if (selection.value.some((file) => file.id === item.id)) {
    selection.value = selection.value.filter((file) => file.id !== item.id);
    emit('deselect', item);
    return;
  }
  if (props.limit <= 0) return;
  selection.value = [...selection.value, item].slice(-props.limit);
  emit('select', [...selection.value]);
};

const handleCopy = (item: IFileSelectItem) => {
  navigator.clipboard.writeText(item.path);
  ElMessage({
    message: '复制成功',
    type: 'success',
  });
};

const handlePreview = (item: IFileSelectItem) => {
  window.open(item.path, '_blank');
};
const handleDelete = async (item: IFileSelectItem) => {
  emit('delete', item);
};

const handlePageChange = (page: number) => {
  keyword.value = '';
  emit('pageChange', page);
};

defineExpose({
  selected: () => [...selection.value],
});
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <VInput v-model="keyword" placeholder="搜索本页文件">
        <template #prefix>
          <VIcon>
            <Search />
          </VIcon>
        </template>
      </VInput>
      <VUpload
        ref="uploadRef"
        action=""
        :limit="1"
        :on-exceed="handleExceed"
        :auto-upload="true"
        :show-file-list="false"
        :accept="suffixes.join(',')"
        :http-request="handleUpload"
      >
        <template #trigger>
          <VButton type="primary"> 上传 </VButton>
        </template>
      </VUpload>
    </div>
    <div class="flex items-center justify-center" v-if="visibleFiles.length === 0">
      <VEmpty :image-size="200" />
    </div>
    <div v-else class="grid grid-cols-4 gap-4">
      <div
        class="flex flex-col items-center justify-center rounded-md border border-gray-200"
        v-for="item in visibleFiles"
        :key="item.id"
        :class="{ selected: selection.some((file) => file.id === item.id) }"
      >
        <div
          class="flex w-full cursor-pointer flex-col items-center justify-center"
          @click="handleSelect(item)"
        >
          <div
            v-if="type !== EFileType.IMAGE"
            style="width: 100px; height: 100px"
            class="flex flex-col items-center justify-center bg-gray-100 text-gray-400"
          >
            <VIcon size="36">
              <VideoPlay v-if="type === EFileType.MEDIA" />
              <Document v-else />
            </VIcon>
            <div>{{ item.suffix.toUpperCase() }}</div>
          </div>
          <VImage v-else :src="item.name" style="width: 180px; height: 100px" fit="contain" />
          <div
            class="line-clamp-2 w-full overflow-hidden bg-gray-100 p-2 text-sm break-all text-ellipsis text-gray-500"
            style="height: 50px"
            :title="item.originalName"
          >
            {{ item.originalName }}
          </div>
        </div>
        <div class="flex w-full items-center justify-center gap-1 bg-gray-100 p-2">
          <VTooltip effect="dark" content="复制链接" placement="top">
            <VButton size="small" @click="handleCopy(item)">
              {{ '复制' }}
            </VButton>
          </VTooltip>
          <VButton
            style="margin-left: 0 !important"
            type="primary"
            size="small"
            @click="handlePreview(item)"
          >
            {{ '预览' }}
          </VButton>
          <VPopconfirm placement="top" title="确定删除吗？" @confirm="handleDelete(item)">
            <template #reference>
              <VButton style="margin-left: 0 !important" type="danger" size="small">
                {{ '删除' }}
              </VButton>
            </template>
          </VPopconfirm>
        </div>
      </div>
    </div>
    <div class="flex justify-end" v-if="pagination.total > pagination.size">
      <VPagination
        background
        layout="total, prev, pager, next"
        :total="pagination.total || 0"
        :page-size="pagination.size"
        :current-page="pagination.page"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.selected {
  border-color: var(--el-color-primary);
}
</style>

<script setup lang="ts">
import type { VIconFontProps } from './types';

import '../assets/iconfont.css';

withDefaults(defineProps<VIconFontProps>(), {
  size: '16px',
  color: 'inherit',
  prefix: 'icon',
  fontfamily: 'iconfont',
});
</script>

<template>
  <i
    :class="[fontfamily, `${prefix}-${icon}`, customClass]"
    :style="{ fontSize: typeof size === 'number' ? `${size}px` : size, color }"
  />
</template>

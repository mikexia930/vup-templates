<script setup lang="ts">
import type { InputEmit, InputProps } from './types';

defineOptions({ name: 'VInput', inheritAttrs: false });

withDefaults(defineProps<InputProps>(), { type: 'text', size: 'medium' });
const emit = defineEmits<InputEmit>();

function inputValue(event: Event) {
  return (event.target as HTMLInputElement).value;
}
</script>

<template>
  <span class="input-wrapper">
    <input
      v-bind="$attrs"
      class="input"
      :data-size="size"
      :type="type === 'password' && showPassword ? 'text' : type"
      :disabled="disabled"
      :readonly="readonly"
      :placeholder="placeholder"
      :value="value"
      :maxlength="maxlength"
      :minlength="minlength"
      @input="emit('update:value', inputValue($event))"
      @change="emit('change', inputValue($event))"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <button
      v-if="clearable && !disabled && !readonly && value != null && value !== ''"
      type="button"
      aria-label="清空"
      @click="emit('update:value', '')"
    >
      ×
    </button>
  </span>
</template>

<style scoped>
.input-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.input {
  min-width: 0;
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
}

.input[data-size='small'] {
  padding: 6px 10px;
  font-size: 12px;
}

.input[data-size='large'] {
  padding: 12px 16px;
  font-size: 16px;
}

.input:disabled,
.input:read-only {
  background: #f5f7fa;
}

button {
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 16px;
}
</style>

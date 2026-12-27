<script setup lang="ts">
import { switchLanguage } from '@/locales';

const { t, locale } = useI18n();
const platform = ref('');
const viewport = ref('');
const pixelRatio = ref(0);

function updateViewport({ windowWidth, windowHeight }: UniApp.WindowResizeResultSize) {
  viewport.value = `${windowWidth} × ${windowHeight} px`;
}

function onResize({ size }: UniApp.WindowResizeResult) {
  updateViewport(size);
}

onMounted(() => {
  const info = uni.getSystemInfoSync();
  platform.value = info.uniPlatform === 'web' ? 'H5' : info.uniPlatform;
  pixelRatio.value = info.pixelRatio;
  updateViewport(info);
  uni.onWindowResize?.(onResize);
});

onUnmounted(() => uni.offWindowResize?.(onResize));
</script>

<template>
  <view class="demo">
    <view class="header">
      <text class="brand">VUP</text>
      <button class="language" @click="switchLanguage(locale === 'zh-CN' ? 'en-US' : 'zh-CN')">
        {{ locale === 'zh-CN' ? 'English' : '中文' }}
      </button>
    </view>

    <view class="card">
      <view class="title">
        <image class="logo" src="/static/logo.png" />
        <text>{{ t('demo.title') }}</text>
      </view>
      <view class="row">
        <text>{{ t('demo.platform') }}</text>
        <text class="value">{{ platform || '—' }}</text>
      </view>
      <view class="row">
        <text>{{ t('demo.viewport') }}</text>
        <text class="value">{{ viewport || '—' }}</text>
      </view>
      <view class="row">
        <text>{{ t('demo.pixelRatio') }}</text>
        <text class="value">{{ pixelRatio || '—' }}</text>
      </view>
    </view>
  </view>
</template>

<style scoped>
.demo {
  max-width: 560px;
  margin: 0 auto;
  padding: calc(var(--status-bar-height, 0px) + 24px) 20px 32px;
  color: #172235;
  /* #ifdef MP */
  padding-top: calc(var(--status-bar-height, 0px) + 56px);
  /* #endif */
}

.header,
.title,
.row {
  display: flex;
  align-items: center;
}

.header,
.row {
  justify-content: space-between;
}

.brand {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
}

.language {
  margin: 0;
  padding: 0 14px;
  border-radius: 24px;
  background: #e7eefb;
  color: #2457aa;
  font-size: 14px;
  line-height: 44px;
}

.language::after {
  border: none;
}

.card {
  margin-top: 32rpx;
  padding: 0 20px;
  border: 1px solid #e3e8ef;
  border-radius: 16px;
  background: #fff;
}

.title {
  padding: 22px 0;
  font-size: 19px;
  font-weight: 600;
}

.logo {
  width: 28px;
  height: 28px;
  margin-right: 12px;
  border-radius: 7px;
}

.row {
  flex-wrap: wrap;
  padding: 18px 0;
  border-top: 1px solid #edf0f5;
  color: #617089;
  font-size: 15px;
}

.value {
  color: #172235;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
</style>

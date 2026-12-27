import VIconFont from './iconfont/VIconFont.vue';
import type { VIconFontProps } from './iconfont/types';
import type { App } from 'vue';

export { VIconFont, type VIconFontProps };

export default {
  install(app: App) {
    app.component('VIconFont', VIconFont);
  },
};

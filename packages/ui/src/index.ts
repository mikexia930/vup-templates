import './styles';
import type { App } from 'vue';
import * as components from './components';
import { VFileList, VFileModal } from './fileManager';

export * from './components';
export * from './fileManager';

// 方法型 API 只做具名导出，不注册成 Vue 组件。
export {
  ElLoading as VLoading,
  ElMessage as VMessage,
  ElMessageBox as VMessageBox,
  ElNotification as VNotification,
} from 'element-plus';

export default {
  install(app: App) {
    for (const [name, component] of Object.entries({ ...components, VFileList, VFileModal })) {
      app.component(name, component);
    }
  },
};

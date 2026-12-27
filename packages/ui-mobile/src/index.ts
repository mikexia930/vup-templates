import { IonicVue } from './core';
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';

import type { App } from 'vue';
import * as components from './components';

export * from './components';
export { VMAlert, VMLoading, VMToast } from './core';

export default {
  install(app: App) {
    app.use(IonicVue);
    for (const [name, component] of Object.entries(components)) {
      app.component(name, component);
    }
  },
};

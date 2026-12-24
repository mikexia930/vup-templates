import '@ionic/vue/css/core.css';
import { alertController, loadingController, toastController } from '@ionic/vue';

export { IonicVue } from '@ionic/vue';

type ToastCreateOptions = NonNullable<Parameters<typeof toastController.create>[0]>;
type AlertCreateOptions = NonNullable<Parameters<typeof alertController.create>[0]>;
type LoadingCreateOptions = NonNullable<Parameters<typeof loadingController.create>[0]>;

export async function VMToast(options: ToastCreateOptions | string) {
  const toast = await toastController.create(
    typeof options === 'string' ? { message: options, duration: 1500, position: 'bottom' } : options
  );
  await toast.present();
  return toast;
}

export async function VMAlert(options: AlertCreateOptions) {
  const alert = await alertController.create(options);
  await alert.present();
  return alert;
}

export async function VMLoading(options: LoadingCreateOptions = {}) {
  const loading = await loadingController.create(options);
  await loading.present();
  return loading;
}

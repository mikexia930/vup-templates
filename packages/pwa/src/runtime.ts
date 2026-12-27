/// <reference types="vite-plugin-pwa/vanillajs" />
/// <reference types="vite-plugin-pwa/info" />

export interface RegisterVupPwaOptions {
  immediate?: boolean;
  onRegistered?: (registration: ServiceWorkerRegistration) => void;
  onRegisterError?: (error: unknown) => void;
  onNeedRefresh?: (registration: ServiceWorkerRegistration) => void;
  onOfflineReady?: (registration: ServiceWorkerRegistration) => void;
}

export interface VupPwaState {
  isSupported: boolean;
  isRegistered: boolean;
  isControllingPage: boolean;
  isStandalone: boolean;
}

// 首次打开的页面还没有 controller。只有收到过更新提示才允许手动刷新。
const uncontrolledUpdates = new WeakSet<ServiceWorkerRegistration>();

function canUseServiceWorker() {
  return typeof window !== 'undefined' && Boolean(navigator.serviceWorker);
}

export async function registerVupPwa(
  options: RegisterVupPwaOptions = {}
): Promise<ServiceWorkerRegistration | null> {
  if (!canUseServiceWorker()) return null;

  try {
    // 开发模式默认提供空注册函数，不会触发回调。
    const { pwaInfo } = await import('virtual:pwa-info');
    if (!pwaInfo) return null;
    const { registerSW } = await import('virtual:pwa-register');
    // 已有 waiting worker 时，Workbox 会先通知更新，再返回注册对象。
    let pendingRefresh = false;
    function notifyRefresh(value: ServiceWorkerRegistration) {
      if (!navigator.serviceWorker.controller) uncontrolledUpdates.add(value);
      options.onNeedRefresh?.(value);
    }
    const registration = await new Promise<ServiceWorkerRegistration | undefined>(
      (resolve, reject) => {
        let current: ServiceWorkerRegistration | undefined;
        registerSW({
          immediate: options.immediate ?? true,
          onRegisteredSW(_, value) {
            current = value;
            resolve(value);
          },
          onRegisterError: reject,
          onNeedRefresh() {
            if (current) notifyRefresh(current);
            else pendingRefresh = true;
          },
          onOfflineReady: () => current && options.onOfflineReady?.(current),
        });
      }
    );
    if (!registration) return null;
    options.onRegistered?.(registration);
    if (pendingRefresh) notifyRefresh(registration);
    return registration;
  } catch (error) {
    options.onRegisterError?.(error);
    return null;
  }
}

export async function updateVupPwa(registration?: ServiceWorkerRegistration | null) {
  await registration?.update();
}

export async function activateWaitingVupPwa(registration?: ServiceWorkerRegistration | null) {
  if (!registration) return;
  const prompted = uncontrolledUpdates.delete(registration);
  const { waiting } = registration;
  if (waiting) {
    // 其他标签页仍受控时，新版会等待激活。未受控的当前页收不到插件的自动刷新。
    if (prompted && !navigator.serviceWorker.controller) {
      const onStateChange = () => {
        if (waiting.state !== 'activated' && waiting.state !== 'redundant') return;
        waiting.removeEventListener('statechange', onStateChange);
        if (waiting.state === 'activated' && !navigator.serviceWorker.controller) {
          window.location.reload();
        }
      };
      waiting.addEventListener('statechange', onStateChange);
    }
    waiting.postMessage({ type: 'SKIP_WAITING' });
  } else if (prompted && registration.active && !navigator.serviceWorker.controller) {
    // 新版已自动激活，未受控的页面等不到插件的 controllerchange 刷新。
    window.location.reload();
  }
}

export async function unregisterVupPwa(registration?: ServiceWorkerRegistration | null) {
  return registration?.unregister() ?? false;
}

export async function getVupPwaState(): Promise<VupPwaState> {
  const isSupported = canUseServiceWorker();
  const registration = isSupported ? await navigator.serviceWorker.getRegistration() : undefined;
  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      ('standalone' in navigator && Boolean(navigator.standalone)));

  return {
    isSupported,
    isRegistered: Boolean(registration),
    isControllingPage: isSupported && Boolean(navigator.serviceWorker.controller),
    isStandalone,
  };
}

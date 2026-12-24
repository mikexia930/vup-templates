import type { DemoRuntimeResponse } from './types';

export async function getDemoRuntimeInfo(): Promise<DemoRuntimeResponse> {
  if (window.electronTemplate?.getRuntimeInfo) {
    return window.electronTemplate.getRuntimeInfo();
  }

  if (window.location.protocol === 'file:' || window.navigator.userAgent.includes('Electron/')) {
    throw new Error('Electron bridge unavailable');
  }

  return {
    appVersion: 'web-preview',
    chrome: 'browser',
    electron: 'unavailable',
    node: 'unavailable',
    platform: 'browser',
  };
}

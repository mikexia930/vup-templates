import type { VitePWAOptions } from 'vite-plugin-pwa';
import { VitePWA } from 'vite-plugin-pwa';

import { createDefaultPwaIcons, createVupManifest } from './manifest.ts';

export type { CreateVupManifestOptions, VupPwaIcon, VupWebAppManifest } from './manifest';
export { createDefaultPwaIcons, createVupManifest };
export type { RegisterVupPwaOptions, VupPwaState } from './runtime.ts';
export {
  activateWaitingVupPwa,
  getVupPwaState,
  registerVupPwa,
  unregisterVupPwa,
  updateVupPwa,
} from './runtime.ts';

export interface CreateVupPwaPresetOptions {
  appName: string;
  shortName?: string;
  description?: string;
  lang?: string;
  swFilename?: string;
  swSrc?: string;
  scope?: string;
  startUrl?: string;
  enableInDev?: boolean;
  themeColor?: string;
  backgroundColor?: string;
}

export interface VupPwaPreset {
  injectRegister: 'auto';
  registerType: 'prompt';
  filename: string;
  scope?: string;
  srcDir?: string;
  strategies: 'generateSW' | 'injectManifest';
  manifest: ReturnType<typeof createVupManifest>;
  devOptions: {
    enabled: boolean;
  };
  workbox: {
    cleanupOutdatedCaches: boolean;
    navigateFallback: string;
    globPatterns: string[];
  };
}

export interface CreateVupPwaPluginOptions extends CreateVupPwaPresetOptions {
  overrides?: Partial<VitePWAOptions>;
}

/**
 * 生成一个可直接交给 vite-plugin-pwa 的默认配置对象。
 */
export function createVupPwaPreset(options: CreateVupPwaPresetOptions): VupPwaPreset {
  const { appName, swFilename = 'sw.js', swSrc, enableInDev = false, ...manifest } = options;
  const scope = manifest.scope ?? '/';

  return {
    injectRegister: 'auto',
    registerType: 'prompt',
    filename: swFilename,
    ...(manifest.scope ? { scope } : {}),
    ...(swSrc ? { srcDir: swSrc } : {}),
    strategies: swSrc ? 'injectManifest' : 'generateSW',
    manifest: createVupManifest({
      name: appName,
      startUrl: scope,
      icons: createDefaultPwaIcons(`${scope.replace(/\/$/, '')}/pwa`),
      ...manifest,
    }),
    devOptions: {
      enabled: enableInDev,
    },
    workbox: {
      cleanupOutdatedCaches: true,
      navigateFallback: 'index.html',
      globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
    },
  };
}

export function createVupPwaPlugin(options: CreateVupPwaPluginOptions): ReturnType<typeof VitePWA> {
  const { overrides, ...presetOptions } = options;
  if (overrides?.manifest === false) {
    throw new Error('@vup/pwa requires a web manifest. Remove overrides.manifest: false.');
  }

  return VitePWA({
    ...createVupPwaPreset(presetOptions),
    ...overrides,
  });
}

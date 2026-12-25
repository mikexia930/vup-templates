import { browser } from 'wxt/browser';

export interface ExtensionSettings {
  enableBadge: boolean;
  enableNotifications: boolean;
}

export const defaultSettings: ExtensionSettings = {
  enableBadge: true,
  enableNotifications: true,
};

export async function getExtensionSettings(): Promise<ExtensionSettings> {
  const result = await browser.storage.local.get('settings');
  const settings = result.settings as Partial<ExtensionSettings> | undefined;
  return {
    enableBadge:
      typeof settings?.enableBadge === 'boolean'
        ? settings.enableBadge
        : defaultSettings.enableBadge,
    enableNotifications:
      typeof settings?.enableNotifications === 'boolean'
        ? settings.enableNotifications
        : defaultSettings.enableNotifications,
  };
}

export async function saveExtensionSettings(settings: ExtensionSettings) {
  await browser.storage.local.set({ settings: { ...settings } });
}

export async function getFeatureEnabled(): Promise<boolean> {
  const result = await browser.storage.local.get('featureEnabled');
  return result.featureEnabled === true;
}

export async function setFeatureEnabled(featureEnabled: boolean) {
  await browser.storage.local.set({ featureEnabled });
}

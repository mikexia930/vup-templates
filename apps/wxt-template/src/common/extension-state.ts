import { browser } from 'wxt/browser';

export async function getPopupTitle(): Promise<string> {
  const { popupTitle } = await browser.storage.local.get('popupTitle');
  return typeof popupTitle === 'string' ? popupTitle.trim() : '';
}

export async function savePopupTitle(value: string): Promise<string> {
  const popupTitle = value.trim();
  if (popupTitle) {
    await browser.storage.local.set({ popupTitle });
  } else {
    await browser.storage.local.remove('popupTitle');
  }
  return popupTitle;
}

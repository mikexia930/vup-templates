import { createHttpClient } from '@/libs/http';
import { getCurrentLocale } from '@/locales';

export const http = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
  getLocale: getCurrentLocale,
});

export type { ApiResponse, HttpRequestConfig } from '@/libs/http';
export { HttpError } from '@/libs/http';

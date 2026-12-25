import { Capacitor } from '@capacitor/core';
import i18n from '../locales';

export interface RequestOptions extends RequestInit {
  query?: Record<string, string | number | boolean | null | undefined>;
}

function buildUrl(url: string, query?: RequestOptions['query']) {
  const baseURL = import.meta.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_BASE;
  const httpUrl = /^https?:\/\//i;
  const path =
    baseURL && !httpUrl.test(url) ? `${baseURL.replace(/\/$/, '')}/${url.replace(/^\//, '')}` : url;
  // 原生 WebView 的站点地址用于加载应用资源，不能当作业务后端。
  const native = Capacitor.isNativePlatform();
  if (native && !httpUrl.test(path)) {
    throw new Error('请将 VITE_API_BASE_URL 设为完整的 HTTP(S) 地址，或传入完整的接口地址。');
  }
  const requestUrl = new URL(path, native ? undefined : window.location.origin);

  Object.entries(query || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      requestUrl.searchParams.set(key, String(value));
    }
  });

  return requestUrl.toString();
}

async function request<T>(url: string, options: RequestOptions = {}): Promise<T | undefined> {
  const { query, headers, ...fetchOptions } = options;
  const requestHeaders = new Headers(headers);
  if (!requestHeaders.has('Accept-Language')) {
    requestHeaders.set('Accept-Language', i18n.global.locale.value);
  }

  const response = await fetch(buildUrl(url, query), {
    ...fetchOptions,
    headers: requestHeaders,
  });

  if (!response.ok) {
    throw Object.assign(new Error(response.statusText || `HTTP ${response.status}`), {
      status: response.status,
    });
  }

  if (
    response.status === 204 ||
    response.status === 205 ||
    fetchOptions.method?.toUpperCase() === 'HEAD'
  ) {
    return undefined;
  }
  return response.json() as Promise<T>;
}

export const isRequestCanceled = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

export default Object.assign(request, {
  get: <T>(url: string, options?: RequestOptions) => request<T>(url, { ...options, method: 'GET' }),
  post: <T>(url: string, body?: unknown, options?: RequestOptions) => {
    const headers = new Headers(options?.headers);
    const config: RequestOptions = { ...options, method: 'POST', headers };
    if (body !== undefined) {
      if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
      config.body = JSON.stringify(body);
    }
    return request<T>(url, config);
  },
  isCanceled: isRequestCanceled,
});

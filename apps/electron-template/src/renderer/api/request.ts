import i18n from '../locales';

export interface RequestOptions extends RequestInit {
  query?: Record<string, string | number | boolean | null | undefined>;
}

function buildUrl(url: string, query?: RequestOptions['query']) {
  const baseURL = import.meta.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_BASE;
  const path =
    baseURL && !/^https?:\/\//i.test(url)
      ? `${baseURL.replace(/\/$/, '')}/${url.replace(/^\//, '')}`
      : url;
  // 打包后的页面由 file:// 加载，不能把相对接口地址当成本地文件读取。
  const requestUrl = new URL(path, window.location.href);
  if (!['http:', 'https:'].includes(requestUrl.protocol)) {
    throw new Error('请将 VITE_API_BASE_URL 设为完整的 HTTP(S) 地址，或传入完整的接口地址。');
  }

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

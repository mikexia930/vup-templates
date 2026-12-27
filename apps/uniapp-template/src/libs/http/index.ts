export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS' | 'HEAD';
type RequestData = UniApp.RequestOptions['data'];

export interface HttpRequestConfig {
  url: string;
  method?: HttpMethod;
  params?: Record<string, unknown>;
  data?: RequestData;
  header?: Record<string, string>;
  timeout?: number;
  dataType?: string;
  responseType?: 'text' | 'arraybuffer';
  cancelKey?: string;
  cancelScope?: string;
}

export interface CreateHttpClientOptions {
  baseURL?: string;
  timeout?: number;
  getLocale?: () => string | null | undefined;
}

export class HttpError extends Error {
  status = 0;
  response?: unknown;
  canceled = false;
  timeout = false;
  raw?: unknown;

  constructor(message: string, details: Partial<HttpError>) {
    super(message);
    this.name = 'HttpError';
    Object.assign(this, details);
  }
}

type Options = Omit<HttpRequestConfig, 'url' | 'method'>;
type WriteOptions = Omit<Options, 'data' | 'params'>;

interface PendingRequest {
  key: string | undefined;
  scope: string | undefined;
  abort: () => void;
}

export function createHttpClient({
  baseURL = '',
  timeout = 15000,
  getLocale,
}: CreateHttpClientOptions = {}) {
  const pending = new Set<PendingRequest>();

  function request<T = unknown>(config: HttpRequestConfig): Promise<T | undefined> {
    const {
      method = 'GET',
      url,
      params,
      data,
      header,
      cancelKey,
      cancelScope,
      ...options
    } = config;

    return new Promise((resolve, reject) => {
      const headers = { ...header };
      if (!Object.keys(headers).some((key) => key.toLowerCase() === 'accept-language')) {
        const locale = getLocale?.();
        if (locale) headers['Accept-Language'] = locale;
      }

      const body = method === 'GET' ? (params ?? data) : (data ?? params);
      let task: UniApp.RequestTask;
      const item: PendingRequest = {
        key: cancelKey,
        scope: cancelScope,
        abort() {
          // 有些平台中止任务后不再回调，先结束 Promise 并忽略迟到的响应。
          if (!pending.delete(item)) return;
          reject(new HttpError('请求已取消', { canceled: true }));
          try {
            task.abort();
          } catch {
            // 任务已结束时仍要继续清理其他请求。
          }
        },
      };

      pending.add(item);
      try {
        task = uni.request({
          timeout,
          ...options,
          url:
            baseURL && !/^https?:\/\//i.test(url)
              ? `${baseURL.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`
              : url,
          method,
          header: headers,
          ...(body !== undefined && { data: body }),
          success({ statusCode: status, data: response }) {
            if (!pending.delete(item)) return;
            if (status < 200 || status >= 300) {
              reject(new HttpError(`HTTP ${status}`, { status, response }));
              return;
            }
            if (method === 'HEAD' || status === 204 || status === 205) return resolve(undefined);
            resolve(response as T);
          },
          fail(error) {
            if (!pending.delete(item)) return;
            const message = error.errMsg || '请求失败';
            reject(
              new HttpError(message, {
                canceled: /abort/i.test(message),
                timeout: /timeout/i.test(message),
                raw: error,
              })
            );
          },
        });
      } catch (error) {
        pending.delete(item);
        reject(error);
      }
    });
  }

  return {
    request,
    get: <T = unknown>(url: string, options?: Options) =>
      request<T>({ ...options, url, method: 'GET' }),
    post: <T = unknown>(url: string, data?: RequestData, options?: WriteOptions) =>
      request<T>({ ...options, url, method: 'POST', data }),
    put: <T = unknown>(url: string, data?: RequestData, options?: WriteOptions) =>
      request<T>({ ...options, url, method: 'PUT', data }),
    delete: <T = unknown>(url: string, options?: Options) =>
      request<T>({ ...options, url, method: 'DELETE' }),
    cancel(key: string) {
      for (const item of pending) if (item.key === key) item.abort();
    },
    cancelAll(scope?: string) {
      for (const item of pending) if (scope === undefined || item.scope === scope) item.abort();
    },
    isCanceled: (error: unknown) => error instanceof HttpError && error.canceled,
  };
}

export type HttpClient = ReturnType<typeof createHttpClient>;

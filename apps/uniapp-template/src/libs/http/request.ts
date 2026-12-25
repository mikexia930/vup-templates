/**
 * HTTP 抽象层核心实现
 * 基于 uni.request，提供 Promise / 拦截器 / 业务码解包 / 取消队列等能力
 */
import { HttpError } from './types';
import type {
  ApiResponse,
  CreateHttpClientOptions,
  HttpClient,
  HttpMethod,
  HttpRequestConfig,
} from './types';

// ---------- 工具函数 ----------

function defaultIsSuccessCode(code: number) {
  return code === 0;
}

function joinUrl(baseURL: string, url: string) {
  if (!url) return baseURL;
  if (/^https?:\/\//i.test(url)) return url;
  if (!baseURL) return url;
  return `${baseURL.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`;
}

function normalizeMethod(method?: HttpMethod): HttpMethod {
  return (method ?? 'GET').toUpperCase() as HttpMethod;
}

function createAutoCancelKey(config: HttpRequestConfig) {
  const method = normalizeMethod(config.method);
  const url = config.url ?? '';
  const payload = config.params ?? config.data;
  const payloadStr =
    payload && typeof payload === 'object' ? JSON.stringify(payload) : String(payload ?? '');
  return `${method}:${url}:${payloadStr}`;
}

function isApiResponseShape<T>(payload: unknown): payload is ApiResponse<T> {
  return (
    typeof payload === 'object' &&
    payload !== null &&
    'code' in payload &&
    typeof (payload as { code: unknown }).code === 'number'
  );
}

function unwrapResponseData<T>(
  payload: unknown,
  isSuccessCode: (code: number) => boolean,
  strictResponse: boolean,
  onBusinessError?: (error: Error, message: string) => void
): T | undefined {
  if (!isApiResponseShape<T>(payload)) {
    if (strictResponse) {
      throw new Error('响应结构不符合 ApiResponse 约定，请检查后端返回格式或关闭 strictResponse');
    }
    return payload as T;
  }

  if (!isSuccessCode(payload.code)) {
    const message = payload.message || '业务请求失败';
    const businessError = new Error(message);
    onBusinessError?.(businessError, message);
    throw businessError;
  }

  return payload.data;
}

// ---------- 内部状态 ----------

interface PendingRequest {
  key: string | undefined;
  scope: string | undefined;
  abort: () => void;
}

export function createHttpClient(options: CreateHttpClientOptions = {}): HttpClient {
  const {
    baseURL = '',
    timeout = 15000,
    headers: defaultHeaders = {},
    getAccessToken,
    getLocale,
    onUnauthorized,
    onResponseError,
    onBusinessError,
    isSuccessCode = defaultIsSuccessCode,
    strictResponse = true,
  } = options;

  // 同一页面或同一 key 下可能同时有多个请求。
  const pending = new Set<PendingRequest>();

  function cancel(key: string) {
    for (const item of pending) {
      if (item.key === key) item.abort();
    }
  }

  function cancelAll(scope?: string) {
    for (const item of pending) {
      if (scope === undefined || item.scope === scope) item.abort();
    }
  }

  function isCanceled(error: unknown): boolean {
    return error instanceof HttpError && error.canceled;
  }

  function buildHeaders(config: HttpRequestConfig): Record<string, string> {
    const headers: Record<string, string> = {};
    const names = new Map<string, string>();
    for (const [key, value] of Object.entries({ ...defaultHeaders, ...config.header })) {
      const name = key.toLowerCase();
      const previous = names.get(name);
      if (previous) delete headers[previous];
      names.set(name, key);
      headers[key] = value;
    }

    if (!names.has('content-type')) headers['Content-Type'] = 'application/json';
    if (!config.skipAuth && !names.has('authorization')) {
      const token = getAccessToken?.();
      if (token) headers.Authorization = `Bearer ${token}`;
    }
    if (!names.has('accept-language')) {
      const locale = getLocale?.();
      if (locale) headers['Accept-Language'] = locale;
    }
    return headers;
  }

  function request<T = unknown>(config: HttpRequestConfig): Promise<T | undefined> {
    return new Promise<T | undefined>((resolve, reject) => {
      const method = normalizeMethod(config.method);
      const mode = config.mode ?? 'parallel';
      const key =
        config.cancelKey || (mode === 'parallel' ? undefined : createAutoCancelKey(config));

      if (key && mode === 'takeLatest') cancel(key);
      if (key && mode === 'takeFirst' && Array.from(pending).some((item) => item.key === key)) {
        return reject(new HttpError('同一请求正在进行中', { canceled: true, config }));
      }

      const url = joinUrl(baseURL, config.url ?? '');
      const header = buildHeaders(config);
      const data =
        method === 'GET' ? (config.params ?? config.data) : (config.data ?? config.params);

      // 先结束本地请求，再通知平台中止，忽略迟到的回调。
      let task: UniApp.RequestTask;
      const item: PendingRequest = {
        key,
        scope: config.cancelScope,
        abort() {
          fail({ errMsg: 'request:fail abort' });
          try {
            task.abort();
          } catch {
            // 平台任务可能已结束，继续取消其他请求。
          }
        },
      };

      function fail(err: { errMsg?: string }) {
        if (!pending.delete(item)) return;
        const message = err.errMsg ?? '请求失败';
        const canceled = /abort/i.test(message);
        const timedOut = /timeout/i.test(message);
        const error = new HttpError(canceled ? '请求已取消' : timedOut ? '请求超时' : message, {
          canceled,
          timeout: timedOut,
          raw: err,
          config,
        });
        reject(error);
        if (!config.silent && (!canceled || config.silentCancel === false)) {
          onResponseError?.(error, error.message);
        }
      }

      function success(res: UniApp.RequestSuccessCallbackResult) {
        if (!pending.delete(item)) return;
        const status = res.statusCode;
        if (status < 200 || status >= 300) {
          const error = new HttpError(`HTTP ${status}`, { status, response: res.data, config });
          reject(error);
          if (status === 401) onUnauthorized?.(error);
          if (!config.silent) onResponseError?.(error, error.message);
          return;
        }

        if (method === 'HEAD' || status === 204 || status === 205) return resolve(undefined);
        try {
          resolve(
            unwrapResponseData<T>(
              res.data,
              isSuccessCode,
              strictResponse,
              config.silent ? undefined : onBusinessError
            )
          );
        } catch (error) {
          reject(error);
        }
      }

      pending.add(item);
      try {
        task = uni.request({
          url,
          method,
          header,
          ...(data !== undefined && { data: data as string | AnyObject | ArrayBuffer }),
          timeout: config.timeout ?? timeout,
          ...(config.dataType !== undefined && { dataType: config.dataType }),
          ...(config.responseType !== undefined && { responseType: config.responseType }),
          success,
          fail,
        });
      } catch (error) {
        pending.delete(item);
        reject(error);
      }
    });
  }

  return {
    cancel,
    cancelAll,
    isCanceled,
    request,
    get: <T = unknown>(url: string, config?: Omit<HttpRequestConfig, 'url' | 'method'>) =>
      request<T>({ ...config, url, method: 'GET' }),
    post: <T = unknown>(
      url: string,
      data?: unknown,
      config?: Omit<HttpRequestConfig, 'url' | 'method' | 'data'>
    ) => request<T>({ ...config, url, method: 'POST', data }),
    put: <T = unknown>(
      url: string,
      data?: unknown,
      config?: Omit<HttpRequestConfig, 'url' | 'method' | 'data'>
    ) => request<T>({ ...config, url, method: 'PUT', data }),
    delete: <T = unknown>(url: string, config?: Omit<HttpRequestConfig, 'url' | 'method'>) =>
      request<T>({ ...config, url, method: 'DELETE' }),
  };
}

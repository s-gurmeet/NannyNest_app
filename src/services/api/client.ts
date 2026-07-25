import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios';
import {APP_ENV} from '../../config/env';
import {StorageService} from '../../storage';
import {AuthTokens} from '@models';
import {
  isRetryableError,
  shouldRefreshToken,
  toApiError,
} from './errors';
import {notifyAuthFailure} from './session';

type RetriableConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _retryCount?: number;
};

let isRefreshing = false;
let refreshQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null) => {
  refreshQueue.forEach(promise => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });
  refreshQueue = [];
};

const refreshClient = axios.create({
  baseURL: APP_ENV.API_BASE_URL,
  timeout: APP_ENV.REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

const refreshAccessToken = async (): Promise<string> => {
  const refreshToken = StorageService.getRefreshToken();
  if (!refreshToken) {
    throw toApiError({message: 'Session expired. Please sign in again.', status: 401});
  }

  const {data} = await refreshClient.post<{tokens: AuthTokens} | AuthTokens>(
    '/auth/refresh',
    {refreshToken},
  );

  const tokens =
    'tokens' in data && data.tokens
      ? data.tokens
      : (data as AuthTokens);

  if (!tokens?.accessToken || !tokens?.refreshToken) {
    throw toApiError({message: 'Invalid refresh response', status: 401});
  }

  StorageService.setTokens(tokens);
  return tokens.accessToken;
};

const sleep = (ms: number) =>
  new Promise<void>(resolve => {
    setTimeout(resolve, ms);
  });

export const apiClient: AxiosInstance = axios.create({
  baseURL: APP_ENV.API_BASE_URL,
  timeout: APP_ENV.REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = StorageService.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const config = (error.config || {}) as RetriableConfig;
    const url = config.url ?? '';
    const status = error.response?.status;

    // --- JWT refresh on 401 ---
    if (shouldRefreshToken(error, url) && !config._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          refreshQueue.push({
            resolve: (token: string) => {
              config.headers = config.headers ?? {};
              config.headers.Authorization = `Bearer ${token}`;
              resolve(apiClient(config));
            },
            reject,
          });
        });
      }

      config._retry = true;
      isRefreshing = true;

      try {
        const accessToken = await refreshAccessToken();
        processQueue(null, accessToken);
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${accessToken}`;
        return apiClient(config);
      } catch (refreshError) {
        processQueue(refreshError, null);
        StorageService.clearTokens();
        StorageService.clearUser();
        notifyAuthFailure();
        return Promise.reject(toApiError(refreshError));
      } finally {
        isRefreshing = false;
      }
    }

    // Immediate auth failure without refresh path
    if (status === 401 && !shouldRefreshToken(error, url)) {
      // login failures etc. — don't wipe session unless we had a token
    }

    // --- Network / 5xx retries ---
    const retryCount = config._retryCount ?? 0;
    if (
      isRetryableError(error) &&
      retryCount < APP_ENV.MAX_RETRIES &&
      config.method?.toLowerCase() === 'get'
    ) {
      config._retryCount = retryCount + 1;
      const delayMs = APP_ENV.RETRY_BASE_DELAY_MS * 2 ** retryCount;
      await sleep(delayMs);
      return apiClient(config as AxiosRequestConfig);
    }

    return Promise.reject(toApiError(error));
  },
);

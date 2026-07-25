import {ApiError} from '@models';

export const toApiError = (error: unknown): ApiError => {
  if (error && typeof error === 'object' && 'message' in error) {
    const err = error as ApiError & {response?: {status?: number; data?: ApiError}};
    if (err.response) {
      return {
        message:
          err.response.data?.message ??
          err.message ??
          'Something went wrong. Please try again.',
        code: err.response.data?.code,
        status: err.response.status,
      };
    }
    return {
      message: err.message || 'Something went wrong. Please try again.',
      code: err.code,
      status: err.status,
    };
  }

  if (typeof error === 'string') {
    return {message: error};
  }

  return {message: 'Something went wrong. Please try again.'};
};

export const getErrorMessage = (error: unknown, fallback?: string): string =>
  toApiError(error).message || fallback || 'Something went wrong. Please try again.';

/** Retry network blips and 5xx — not auth/validation errors. */
export const isRetryableError = (error: unknown): boolean => {
  const status = toApiError(error).status;
  if (status == null) {
    return true; // network / timeout
  }
  if (status === 408 || status === 429) {
    return true;
  }
  return status >= 500 && status < 600;
};

export const shouldRefreshToken = (error: unknown, url?: string): boolean => {
  const status = toApiError(error).status;
  if (status !== 401) {
    return false;
  }
  const path = url ?? '';
  return !(
    path.includes('/auth/login') ||
    path.includes('/auth/register') ||
    path.includes('/auth/refresh') ||
    path.includes('/auth/forgot-password')
  );
};

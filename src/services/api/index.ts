import {APP_ENV} from '../../config/env';
import {
  liveAuthApi,
  liveBookingApi,
  liveMessageApi,
  liveNannyApi,
  liveNotificationApi,
  livePaymentApi,
  liveProfileApi,
  liveReviewApi,
} from './live';
import {
  mockAuthApi,
  mockBookingApi,
  mockMessageApi,
  mockNannyApi,
  mockNotificationApi,
  mockPaymentApi,
  mockProfileApi,
  mockReviewApi,
} from './mock';

const useMock = APP_ENV.USE_MOCK;

export const authApi = useMock ? mockAuthApi : liveAuthApi;
export const nannyApi = useMock ? mockNannyApi : liveNannyApi;
export const bookingApi = useMock ? mockBookingApi : liveBookingApi;
export const messageApi = useMock ? mockMessageApi : liveMessageApi;
export const notificationApi = useMock
  ? mockNotificationApi
  : liveNotificationApi;
export const profileApi = useMock ? mockProfileApi : liveProfileApi;
export const paymentApi = useMock ? mockPaymentApi : livePaymentApi;
export const reviewApi = useMock ? mockReviewApi : liveReviewApi;

export {apiClient} from './client';
export {toApiError, getErrorMessage, isRetryableError} from './errors';
export {setAuthFailureHandler} from './session';
export {APP_ENV} from '../../config/env';

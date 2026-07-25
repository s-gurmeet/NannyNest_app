import {
  AuthResponse,
  AuthTokens,
  Booking,
  Conversation,
  CreateBookingPayload,
  LoginCredentials,
  Message,
  Nanny,
  NannyFilters,
  NotificationItem,
  PaginatedResponse,
  RegisterPayload,
  Review,
  User,
} from '@models';
import {apiClient} from './client';

/** Live REST implementations — match planned Express routes. */
export const liveAuthApi = {
  login: async (credentials: LoginCredentials) => {
    const {data} = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return data;
  },
  register: async (payload: RegisterPayload) => {
    const {data} = await apiClient.post<AuthResponse>('/auth/register', payload);
    return data;
  },
  forgotPassword: async (email: string) => {
    const {data} = await apiClient.post<{message: string}>(
      '/auth/forgot-password',
      {email},
    );
    return data;
  },
  logout: async () => {
    await apiClient.post('/auth/logout');
  },
  refresh: async (refreshToken: string) => {
    const {data} = await apiClient.post<{tokens: AuthTokens}>('/auth/refresh', {
      refreshToken,
    });
    return data.tokens;
  },
  me: async () => {
    const {data} = await apiClient.get<User>('/auth/me');
    return data;
  },
};

export const liveNannyApi = {
  list: async (filters: NannyFilters = {}) => {
    const {data} = await apiClient.get<PaginatedResponse<Nanny>>('/nannies', {
      params: filters,
    });
    return data;
  },
  getById: async (id: string) => {
    const {data} = await apiClient.get<Nanny>(`/nannies/${id}`);
    return data;
  },
  getReviews: async (nannyId: string) => {
    const {data} = await apiClient.get<Review[]>(`/nannies/${nannyId}/reviews`);
    return data;
  },
  getAvailability: async (nannyId: string) => {
    const {data} = await apiClient.get<{dates: string[]; slots: Record<string, string[]>}>(
      `/nannies/${nannyId}/availability`,
    );
    return data;
  },
};

export const liveBookingApi = {
  list: async () => {
    const {data} = await apiClient.get<Booking[]>('/bookings');
    return data;
  },
  getById: async (id: string) => {
    const {data} = await apiClient.get<Booking>(`/bookings/${id}`);
    return data;
  },
  create: async (payload: CreateBookingPayload) => {
    const {data} = await apiClient.post<Booking>('/bookings', payload);
    return data;
  },
  cancel: async (id: string) => {
    const {data} = await apiClient.post<Booking>(`/bookings/${id}/cancel`);
    return data;
  },
};

export const liveMessageApi = {
  getConversations: async () => {
    const {data} = await apiClient.get<Conversation[]>('/conversations');
    return data;
  },
  getMessages: async (conversationId: string) => {
    const {data} = await apiClient.get<Message[]>(
      `/conversations/${conversationId}/messages`,
    );
    return data;
  },
  sendMessage: async (conversationId: string, text: string) => {
    const {data} = await apiClient.post<Message>(
      `/conversations/${conversationId}/messages`,
      {text},
    );
    return data;
  },
};

export const liveNotificationApi = {
  list: async () => {
    const {data} = await apiClient.get<NotificationItem[]>('/notifications');
    return data;
  },
  markRead: async (id: string) => {
    const {data} = await apiClient.post<NotificationItem>(
      `/notifications/${id}/read`,
    );
    return data;
  },
};

export const liveProfileApi = {
  get: async () => {
    const {data} = await apiClient.get<User>('/users/me');
    return data;
  },
  update: async (payload: Partial<User>) => {
    const {data} = await apiClient.patch<User>('/users/me', payload);
    return data;
  },
};

export const livePaymentApi = {
  createOrder: async (payload: {
    bookingId?: string;
    amount: number;
    currency?: string;
  }) => {
    const {data} = await apiClient.post<{
      orderId: string;
      amount: number;
      currency: string;
      keyId: string;
    }>('/payments/orders', payload);
    return data;
  },
  verify: async (payload: {
    orderId: string;
    paymentId: string;
    signature: string;
  }) => {
    const {data} = await apiClient.post<{success: boolean; bookingId?: string}>(
      '/payments/verify',
      payload,
    );
    return data;
  },
};

export const liveReviewApi = {
  create: async (payload: {
    nannyId: string;
    bookingId: string;
    rating: number;
    comment: string;
  }) => {
    const {data} = await apiClient.post<Review>('/reviews', payload);
    return data;
  },
};

import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {QUERY_KEYS} from '@constants';
import {
  authApi,
  bookingApi,
  getErrorMessage,
  messageApi,
  nannyApi,
  notificationApi,
  paymentApi,
  profileApi,
} from '@services/api';
import {
  AuthResponse,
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
import {useAppDispatch} from '@store';
import {logout, setCredentials, updateUser} from '@store/slices/authSlice';

export {getErrorMessage};

export const useNannies = (filters: NannyFilters = {}) =>
  useQuery<PaginatedResponse<Nanny>, {message?: string}>({
    queryKey: [QUERY_KEYS.NANNIES, filters],
    queryFn: () => nannyApi.list(filters),
  });

export const useNanny = (id: string) =>
  useQuery<Nanny, {message?: string}>({
    queryKey: [QUERY_KEYS.NANNY, id],
    queryFn: () => nannyApi.getById(id),
    enabled: Boolean(id),
  });

export const useNannyReviews = (nannyId: string) =>
  useQuery<Review[], {message?: string}>({
    queryKey: [QUERY_KEYS.REVIEWS, nannyId],
    queryFn: () => nannyApi.getReviews(nannyId),
    enabled: Boolean(nannyId),
  });

export const useBookings = () =>
  useQuery<Booking[], {message?: string}>({
    queryKey: [QUERY_KEYS.BOOKINGS],
    queryFn: () => bookingApi.list(),
  });

export const useBooking = (id: string) =>
  useQuery<Booking, {message?: string}>({
    queryKey: [QUERY_KEYS.BOOKING, id],
    queryFn: () => bookingApi.getById(id),
    enabled: Boolean(id),
  });

export const useConversations = () =>
  useQuery<Conversation[], {message?: string}>({
    queryKey: [QUERY_KEYS.CONVERSATIONS],
    queryFn: () => messageApi.getConversations(),
  });

export const useMessages = (conversationId: string) =>
  useQuery<Message[], {message?: string}>({
    queryKey: [QUERY_KEYS.MESSAGES, conversationId],
    queryFn: () => messageApi.getMessages(conversationId),
    enabled: Boolean(conversationId),
  });

export const useNotifications = () =>
  useQuery<NotificationItem[], {message?: string}>({
    queryKey: [QUERY_KEYS.NOTIFICATIONS],
    queryFn: () => notificationApi.list(),
  });

export const useLogin = () => {
  const dispatch = useAppDispatch();
  return useMutation<AuthResponse, {message?: string}, LoginCredentials>({
    mutationFn: credentials => authApi.login(credentials),
    onSuccess: data => {
      dispatch(setCredentials(data));
    },
  });
};

export const useRegister = () => {
  const dispatch = useAppDispatch();
  return useMutation<AuthResponse, {message?: string}, RegisterPayload>({
    mutationFn: payload => authApi.register(payload),
    onSuccess: data => {
      dispatch(setCredentials(data));
    },
  });
};

export const useForgotPassword = () =>
  useMutation<{message: string}, {message?: string}, string>({
    mutationFn: email => authApi.forgotPassword(email),
  });

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      dispatch(logout());
      queryClient.clear();
    },
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation<Booking, {message?: string}, CreateBookingPayload>({
    mutationFn: payload => bookingApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [QUERY_KEYS.BOOKINGS]});
    },
  });
};

export const useCancelBooking = () => {
  const queryClient = useQueryClient();
  return useMutation<Booking, {message?: string}, string>({
    mutationFn: id => bookingApi.cancel(id),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [QUERY_KEYS.BOOKINGS]});
      queryClient.invalidateQueries({queryKey: [QUERY_KEYS.BOOKING]});
    },
  });
};

export const useSendMessage = (conversationId: string) => {
  const queryClient = useQueryClient();
  return useMutation<Message, {message?: string}, string>({
    mutationFn: text => messageApi.sendMessage(conversationId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.MESSAGES, conversationId],
      });
      queryClient.invalidateQueries({queryKey: [QUERY_KEYS.CONVERSATIONS]});
    },
  });
};

export const useUpdateProfile = () => {
  const dispatch = useAppDispatch();
  return useMutation<User, {message?: string}, Partial<User>>({
    mutationFn: payload => profileApi.update(payload),
    onSuccess: user => {
      dispatch(updateUser(user));
    },
  });
};

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationApi.markRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: [QUERY_KEYS.NOTIFICATIONS]});
    },
  });
};

export const useCreatePaymentOrder = () =>
  useMutation({
    mutationFn: (payload: {amount: number; bookingId?: string; currency?: string}) =>
      paymentApi.createOrder(payload),
  });

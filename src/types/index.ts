export type UserRole = 'parent' | 'nanny';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface Nanny {
  id: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  bio: string;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  location: string;
  city: string;
  skills: string[];
  languages: string[];
  verified: boolean;
  available: boolean;
  ageGroups: string[];
}

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface Booking {
  id: string;
  nannyId: string;
  nanny?: Nanny;
  parentId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  totalAmount: number;
  notes?: string;
  address: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participant: Pick<User, 'id' | 'firstName' | 'lastName' | 'avatarUrl'>;
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

export interface Review {
  id: string;
  nannyId: string;
  parentName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  type: 'booking' | 'message' | 'system' | 'promo';
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  total: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
}

export interface CreateBookingPayload {
  nannyId: string;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
  address: string;
  couponCode?: string;
  discountAmount?: number;
  paymentId?: string;
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  label: string;
}

export interface Coupon {
  code: string;
  label: string;
  description: string;
  percentOff?: number;
  amountOff?: number;
  minHours?: number;
}

export interface BookingDraft {
  nannyId: string;
  date: string;
  startTime: string;
  endTime: string;
  address: string;
  notes?: string;
  couponCode?: string;
  discountAmount: number;
  hourlyRate: number;
  hours: number;
  subtotal: number;
  total: number;
}

export interface PaymentResult {
  paymentId: string;
  orderId: string;
  status: 'success' | 'failed';
  amount: number;
  method: string;
}

export interface NannyFilters {
  query?: string;
  city?: string;
  minRate?: number;
  maxRate?: number;
  minRating?: number;
  availableOnly?: boolean;
  verifiedOnly?: boolean;
}

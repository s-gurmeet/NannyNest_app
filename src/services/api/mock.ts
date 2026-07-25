import {DEMO_CREDENTIALS} from '@constants';
import {delay} from '@utils';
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
import {
  mockBookings,
  mockConversations,
  mockMessages,
  mockNannies,
  mockNotifications,
  mockReviews,
  mockUser,
} from '../mock/data';
import {parseHours} from '../mock/booking';

const createToken = () => `nn_${Math.random().toString(36).slice(2)}_${Date.now()}`;

export const mockAuthApi = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(700);
    const valid =
      credentials.email.toLowerCase() === DEMO_CREDENTIALS.email &&
      credentials.password === DEMO_CREDENTIALS.password;
    if (!valid) {
      throw {message: 'Invalid email or password', status: 401};
    }
    return {
      user: mockUser,
      tokens: {accessToken: createToken(), refreshToken: createToken()},
    };
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    await delay(800);
    const user: User = {
      id: `user-${Date.now()}`,
      email: payload.email,
      firstName: payload.firstName,
      lastName: payload.lastName,
      phone: payload.phone,
      role: payload.role,
      createdAt: new Date().toISOString(),
    };
    return {
      user,
      tokens: {accessToken: createToken(), refreshToken: createToken()},
    };
  },

  async forgotPassword(email: string): Promise<{message: string}> {
    await delay(600);
    return {message: `Reset link sent to ${email}`};
  },

  async logout(): Promise<void> {
    await delay(200);
  },
};

export const mockNannyApi = {
  async list(filters: NannyFilters = {}): Promise<PaginatedResponse<Nanny>> {
    await delay(450);
    let results = [...mockNannies];
    if (filters.query) {
      const q = filters.query.toLowerCase();
      results = results.filter(
        n =>
          `${n.firstName} ${n.lastName}`.toLowerCase().includes(q) ||
          n.skills.some(s => s.toLowerCase().includes(q)) ||
          n.city.toLowerCase().includes(q),
      );
    }
    if (filters.city) {
      results = results.filter(n =>
        n.city.toLowerCase().includes(filters.city!.toLowerCase()),
      );
    }
    if (filters.minRate != null) {
      results = results.filter(n => n.hourlyRate >= filters.minRate!);
    }
    if (filters.maxRate != null) {
      results = results.filter(n => n.hourlyRate <= filters.maxRate!);
    }
    if (filters.minRating != null) {
      results = results.filter(n => n.rating >= filters.minRating!);
    }
    if (filters.availableOnly) {
      results = results.filter(n => n.available);
    }
    if (filters.verifiedOnly) {
      results = results.filter(n => n.verified);
    }
    return {data: results, page: 1, totalPages: 1, total: results.length};
  },

  async getById(id: string): Promise<Nanny> {
    await delay(300);
    const nanny = mockNannies.find(n => n.id === id);
    if (!nanny) {
      throw {message: 'Nanny not found', status: 404};
    }
    return nanny;
  },

  async getReviews(nannyId: string): Promise<Review[]> {
    await delay(250);
    return mockReviews.filter(r => r.nannyId === nannyId);
  },
};

export const mockBookingApi = {
  async list(): Promise<Booking[]> {
    await delay(400);
    return mockBookings;
  },

  async getById(id: string): Promise<Booking> {
    await delay(250);
    const booking = mockBookings.find(b => b.id === id);
    if (!booking) {
      throw {message: 'Booking not found', status: 404};
    }
    return booking;
  },

  async create(payload: CreateBookingPayload): Promise<Booking> {
    await delay(700);
    const nanny = mockNannies.find(n => n.id === payload.nannyId);
    const hours = parseHours(payload.startTime, payload.endTime) || 4;
    const subtotal = Math.round((nanny?.hourlyRate ?? 25) * hours);
    const discount = payload.discountAmount ?? 0;
    const booking: Booking = {
      id: `booking-${Date.now()}`,
      nannyId: payload.nannyId,
      date: payload.date,
      startTime: payload.startTime,
      endTime: payload.endTime,
      address: payload.address,
      notes: payload.notes,
      nanny,
      parentId: mockUser.id,
      status: 'confirmed',
      totalAmount: Math.max(subtotal - discount, 0),
      createdAt: new Date().toISOString(),
    };
    mockBookings.unshift(booking);
    return booking;
  },

  async cancel(id: string): Promise<Booking> {
    await delay(400);
    const booking = mockBookings.find(b => b.id === id);
    if (!booking) {
      throw {message: 'Booking not found', status: 404};
    }
    booking.status = 'cancelled';
    return booking;
  },
};

export const mockMessageApi = {
  async getConversations(): Promise<Conversation[]> {
    await delay(350);
    return mockConversations;
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    await delay(300);
    return mockMessages[conversationId] ?? [];
  },

  async sendMessage(conversationId: string, text: string): Promise<Message> {
    await delay(250);
    const message: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: mockUser.id,
      text,
      createdAt: new Date().toISOString(),
      read: true,
    };
    if (!mockMessages[conversationId]) {
      mockMessages[conversationId] = [];
    }
    mockMessages[conversationId].push(message);
    const conv = mockConversations.find(c => c.id === conversationId);
    if (conv) {
      conv.lastMessage = message;
      conv.updatedAt = message.createdAt;
    }
    return message;
  },
};

export const mockNotificationApi = {
  async list(): Promise<NotificationItem[]> {
    await delay(300);
    return mockNotifications;
  },

  async markRead(id: string): Promise<NotificationItem | undefined> {
    await delay(150);
    const item = mockNotifications.find(n => n.id === id);
    if (item) {
      item.read = true;
    }
    return item;
  },
};

export const mockProfileApi = {
  async update(payload: Partial<User>): Promise<User> {
    await delay(500);
    Object.assign(mockUser, payload);
    return {...mockUser};
  },
};

export const mockPaymentApi = {
  async createOrder(payload: {amount: number; currency?: string; bookingId?: string}) {
    await delay(400);
    return {
      orderId: `order_${Date.now()}`,
      amount: payload.amount,
      currency: payload.currency ?? 'USD',
      keyId: 'rzp_test_mock',
    };
  },
  async verify(_payload?: {
    orderId: string;
    paymentId: string;
    signature: string;
  }) {
    await delay(300);
    return {success: true as const};
  },
};

export const mockReviewApi = {
  async create() {
    await delay(300);
    throw {message: 'Reviews API not available in mock mode', status: 501};
  },
};

export const APP_NAME = 'NannyNest';

export {APP_ENV, API_BASE_URL} from '../config/env';

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'nn_access_token',
  REFRESH_TOKEN: 'nn_refresh_token',
  USER: 'nn_user',
  THEME_MODE: 'nn_theme_mode',
  ONBOARDING_COMPLETE: 'nn_onboarding_complete',
  FAVORITES: 'nn_favorites',
} as const;

export const QUERY_KEYS = {
  NANNIES: 'nannies',
  NANNY: 'nanny',
  BOOKINGS: 'bookings',
  BOOKING: 'booking',
  CONVERSATIONS: 'conversations',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications',
  REVIEWS: 'reviews',
  PROFILE: 'profile',
  FAVORITES: 'favorites',
} as const;

export const BOOKING_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export const DEMO_CREDENTIALS = {
  email: 'parent@nannynest.com',
  password: 'Password123!',
};

export const ONBOARDING_SLIDES = [
  {
    id: '1',
    title: 'Trusted Care, Nearby',
    description:
      'Find verified nannies in your neighborhood with transparent ratings and reviews.',
    icon: 'shield-check' as const,
  },
  {
    id: '2',
    title: 'Book in Minutes',
    description:
      'Schedule sittings that fit your calendar — morning, evening, or overnight.',
    icon: 'calendar-clock' as const,
  },
  {
    id: '3',
    title: 'Stay Connected',
    description:
      'Chat with caregivers, track bookings, and get updates in one nest.',
    icon: 'message-text' as const,
  },
];

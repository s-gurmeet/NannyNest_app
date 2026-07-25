import {NavigatorScreenParams} from '@react-navigation/native';
import {BookingDraft, NannyFilters} from '../types';

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Search: undefined;
  Bookings: undefined;
  Messages: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  SearchResults: {
    query?: string;
    filters?: NannyFilters;
  };
  NannyDetail: {nannyId: string};
  BookingDetail: {bookingId: string};
  CreateBooking: {nannyId: string};
  BookingSummary: {draft: BookingDraft};
  Payment: {draft: BookingDraft};
  BookingSuccess: {
    bookingId: string;
    paymentId: string;
    amount: number;
    method: string;
  };
  ActiveBooking: {bookingId: string};
  Chat: {conversationId: string; title: string};
  EditProfile: undefined;
  Settings: undefined;
  Notifications: undefined;
  Favorites: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

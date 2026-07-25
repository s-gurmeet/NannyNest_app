import React, {useMemo} from 'react';
import {NavigationContainer, DarkTheme, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AuthNavigator} from './AuthNavigator';
import {MainTabs} from './MainTabs';
import {lazyScreen} from './lazy';
import {useAuth, useAppTheme} from '@hooks';
import {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/** Lazy stack screens — loaded on first navigation. */
const getSearchResults = lazyScreen(
  () => require('../screens/search/SearchResultsScreen').SearchResultsScreen,
);
const getNannyDetail = lazyScreen(
  () => require('../screens/search/NannyDetailScreen').NannyDetailScreen,
);
const getBookingDetail = lazyScreen(
  () => require('../screens/bookings/BookingDetailScreen').BookingDetailScreen,
);
const getCreateBooking = lazyScreen(
  () => require('../screens/bookings/CreateBookingScreen').CreateBookingScreen,
);
const getBookingSummary = lazyScreen(
  () => require('../screens/bookings/BookingSummaryScreen').BookingSummaryScreen,
);
const getPayment = lazyScreen(
  () => require('../screens/bookings/PaymentScreen').PaymentScreen,
);
const getBookingSuccess = lazyScreen(
  () => require('../screens/bookings/BookingSuccessScreen').BookingSuccessScreen,
);
const getActiveBooking = lazyScreen(
  () => require('../screens/bookings/ActiveBookingScreen').ActiveBookingScreen,
);
const getChat = lazyScreen(
  () => require('../screens/messages/ChatScreen').ChatScreen,
);
const getEditProfile = lazyScreen(
  () => require('../screens/profile/EditProfileScreen').EditProfileScreen,
);
const getSettings = lazyScreen(
  () => require('../screens/profile/SettingsScreen').SettingsScreen,
);
const getNotifications = lazyScreen(
  () => require('../screens/common/NotificationsScreen').NotificationsScreen,
);
const getFavorites = lazyScreen(
  () => require('../screens/common/FavoritesScreen').FavoritesScreen,
);

export const RootNavigator: React.FC = () => {
  const {isAuthenticated, isHydrated} = useAuth();
  const {theme, isDark} = useAppTheme();

  const navTheme = useMemo(
    () => ({
      ...(isDark ? DarkTheme : DefaultTheme),
      colors: {
        ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
        primary: theme.custom.primary,
        background: theme.custom.background,
        card: theme.custom.surface,
        text: theme.custom.onSurface,
        border: theme.custom.border,
        notification: theme.custom.secondary,
      },
    }),
    [isDark, theme],
  );

  if (!isHydrated) {
    return null;
  }

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="SearchResults" getComponent={getSearchResults} />
            <Stack.Screen name="NannyDetail" getComponent={getNannyDetail} />
            <Stack.Screen name="BookingDetail" getComponent={getBookingDetail} />
            <Stack.Screen name="CreateBooking" getComponent={getCreateBooking} />
            <Stack.Screen name="BookingSummary" getComponent={getBookingSummary} />
            <Stack.Screen name="Payment" getComponent={getPayment} />
            <Stack.Screen name="BookingSuccess" getComponent={getBookingSuccess} />
            <Stack.Screen name="ActiveBooking" getComponent={getActiveBooking} />
            <Stack.Screen name="Chat" getComponent={getChat} />
            <Stack.Screen name="EditProfile" getComponent={getEditProfile} />
            <Stack.Screen name="Settings" getComponent={getSettings} />
            <Stack.Screen name="Notifications" getComponent={getNotifications} />
            <Stack.Screen name="Favorites" getComponent={getFavorites} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

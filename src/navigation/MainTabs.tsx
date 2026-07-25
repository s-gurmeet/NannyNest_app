import React, {useCallback} from 'react';
import {StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppTheme} from '@hooks';
import {layout, shadows} from '@theme';
import {lazyScreen} from './lazy';
import {MainTabParamList} from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, {outline: string; filled: string}> =
  {
    Home: {outline: 'home-variant-outline', filled: 'home-variant'},
    Search: {outline: 'magnify', filled: 'magnify'},
    Bookings: {outline: 'calendar-month-outline', filled: 'calendar-month'},
    Messages: {outline: 'message-text-outline', filled: 'message-text'},
    Profile: {outline: 'account-circle-outline', filled: 'account-circle'},
  };

const getHome = lazyScreen(() => require('../screens/home/HomeScreen').HomeScreen);
const getSearch = lazyScreen(
  () => require('../screens/search/SearchScreen').SearchScreen,
);
const getBookings = lazyScreen(
  () => require('../screens/bookings/BookingsScreen').BookingsScreen,
);
const getMessages = lazyScreen(
  () => require('../screens/messages/MessagesScreen').MessagesScreen,
);
const getProfile = lazyScreen(
  () => require('../screens/profile/ProfileScreen').ProfileScreen,
);

type TabIconProps = {
  routeName: keyof MainTabParamList;
  color: string;
  size: number;
  focused: boolean;
};

const TabBarIcon: React.FC<TabIconProps> = React.memo(
  ({routeName, color, size, focused}) => (
    <Icon
      name={focused ? ICONS[routeName].filled : ICONS[routeName].outline}
      color={color}
      size={size}
    />
  ),
);

export const MainTabs: React.FC = () => {
  const {theme} = useAppTheme();

  const screenOptions = useCallback(
    ({route}: {route: {name: keyof MainTabParamList}}) => ({
      headerShown: false as const,
      tabBarShowLabel: false,
      tabBarActiveTintColor: theme.custom.primary,
      tabBarInactiveTintColor: theme.custom.muted,
      tabBarStyle: [
        styles.tabBar,
        shadows.soft,
        {
          backgroundColor: theme.custom.surface,
          borderTopColor: 'transparent',
          height: layout.tabBarHeight,
        },
      ],
      tabBarIcon: ({
        color,
        size,
        focused,
      }: {
        color: string;
        size: number;
        focused: boolean;
      }) => (
        <TabBarIcon
          routeName={route.name}
          color={color}
          size={size + 2}
          focused={focused}
        />
      ),
    }),
    [theme],
  );

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Home" getComponent={getHome} />
      <Tab.Screen name="Search" getComponent={getSearch} />
      <Tab.Screen name="Bookings" getComponent={getBookings} />
      <Tab.Screen name="Messages" getComponent={getMessages} />
      <Tab.Screen name="Profile" getComponent={getProfile} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 0,
    paddingBottom: 10,
    paddingTop: 10,
  },
});

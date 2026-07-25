import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppText} from '@atoms';
import {BookingCard, EmptyState} from '@molecules';
import {HomeHero, NannyList} from '@organisms';
import {useAuth, useAppTheme} from '@hooks';
import {useBookings, useNannies} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {Booking} from '@models';
import {layout, spacing} from '@theme';

export const HomeScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const {user} = useAuth();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const nanniesQuery = useNannies({availableOnly: true});
  const bookingsQuery = useBookings();

  const upcoming = (bookingsQuery.data ?? []).filter(
    (b: Booking) => b.status === 'confirmed' || b.status === 'pending',
  );

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <View style={[styles.container, {backgroundColor: theme.custom.background}]}>
      <NannyList
        data={(nanniesQuery.data?.data ?? []).slice(0, 4)}
        isLoading={nanniesQuery.isLoading}
        isRefreshing={nanniesQuery.isRefetching}
        onRefresh={() => {
          nanniesQuery.refetch();
          bookingsQuery.refetch();
        }}
        onPressNanny={nanny =>
          navigation.navigate('NannyDetail', {nannyId: nanny.id})
        }
        ListHeaderComponent={
          <View>
            <View style={styles.heroWrap}>
              <HomeHero
                greeting={greeting}
                name={user?.firstName ?? 'there'}
                onNotifications={() => navigation.navigate('Notifications')}
              />
            </View>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <AppText variant="headline">Upcoming</AppText>
                <Pressable onPress={() => navigation.navigate('MainTabs', {screen: 'Bookings'})}>
                  <AppText variant="bodySmall" color={theme.custom.primary} weight="600">
                    See all
                  </AppText>
                </Pressable>
              </View>
              {upcoming.length ? (
                upcoming.slice(0, 2).map((booking: Booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onPress={() =>
                      navigation.navigate('ActiveBooking', {
                        bookingId: booking.id,
                      })
                    }
                  />
                ))
              ) : (
                <EmptyState
                  icon="calendar-blank-outline"
                  title="No upcoming bookings"
                  description="Browse caregivers and schedule your next sitting."
                  actionLabel="Find a nanny"
                  onAction={() => navigation.navigate('MainTabs', {screen: 'Search'})}
                />
              )}
            </View>
            <View style={styles.sectionHeader}>
              <AppText variant="headline">Available nearby</AppText>
              <Pressable onPress={() => navigation.navigate('MainTabs', {screen: 'Search'})}>
                <AppText variant="bodySmall" color={theme.custom.primary} weight="600">
                  Explore
                </AppText>
              </Pressable>
            </View>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroWrap: {
    marginHorizontal: -layout.screenPadding,
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
});

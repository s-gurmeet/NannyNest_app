import React, {useCallback, useMemo, useState} from 'react';
import {FlatList, ListRenderItem, StyleSheet, View} from 'react-native';
import {SegmentedButtons} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppLoader, AppText} from '@atoms';
import {BookingCard, EmptyState, ErrorState} from '@molecules';
import {useAppTheme} from '@hooks';
import {getErrorMessage, useBookings} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {Booking, BookingStatus} from '@models';
import {LIST_PERFORMANCE_PROPS, keyExtractorById} from '@utils';
import {layout, spacing} from '@theme';

type Filter = 'upcoming' | 'past' | 'all';

const UPCOMING: BookingStatus[] = ['pending', 'confirmed', 'in_progress'];
const PAST: BookingStatus[] = ['completed', 'cancelled'];

export const BookingsScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [filter, setFilter] = useState<Filter>('upcoming');
  const bookingsQuery = useBookings();

  const data = useMemo((): Booking[] => {
    const bookings: Booking[] = bookingsQuery.data ?? [];
    if (filter === 'upcoming') {
      return bookings.filter(b => UPCOMING.includes(b.status));
    }
    if (filter === 'past') {
      return bookings.filter(b => PAST.includes(b.status));
    }
    return bookings;
  }, [bookingsQuery.data, filter]);

  const renderItem: ListRenderItem<Booking> = useCallback(
    ({item}) => {
      const active = UPCOMING.includes(item.status);
      return (
        <BookingCard
          booking={item}
          onPress={() =>
            navigation.navigate(active ? 'ActiveBooking' : 'BookingDetail', {
              bookingId: item.id,
            })
          }
        />
      );
    },
    [navigation],
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.custom.background,
          paddingTop: insets.top + spacing.sm,
        },
      ]}>
      <View style={styles.header}>
        <AppText variant="displayMedium">Bookings</AppText>
        <SegmentedButtons
          value={filter}
          onValueChange={value => setFilter(value as Filter)}
          buttons={[
            {value: 'upcoming', label: 'Upcoming'},
            {value: 'past', label: 'Past'},
            {value: 'all', label: 'All'},
          ]}
          style={styles.segment}
        />
      </View>

      {bookingsQuery.isLoading ? (
        <AppLoader />
      ) : bookingsQuery.isError ? (
        <ErrorState
          title="Couldn’t load bookings"
          description={getErrorMessage(bookingsQuery.error)}
          onRetry={() => bookingsQuery.refetch()}
        />
      ) : (
        <FlatList
          data={data}
          keyExtractor={keyExtractorById}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          refreshing={bookingsQuery.isRefetching}
          onRefresh={() => bookingsQuery.refetch()}
          ListEmptyComponent={
            <EmptyState
              icon="calendar-outline"
              title="No bookings yet"
              description="When you book a nanny, it will show up here."
              actionLabel="Find a nanny"
              onAction={() => navigation.navigate('MainTabs', {screen: 'Search'})}
            />
          }
          {...LIST_PERFORMANCE_PROPS}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: layout.screenPadding,
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  segment: {marginBottom: spacing.sm},
  list: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.massive,
    flexGrow: 1,
  },
});

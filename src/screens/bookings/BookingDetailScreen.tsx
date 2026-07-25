import React from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import {format, parseISO} from 'date-fns';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppAvatar, AppButton, AppLoader, AppText, Badge} from '@atoms';
import {EmptyState} from '@molecules';
import {ScreenTemplate} from '@templates';
import {BOOKING_STATUS_LABELS} from '@constants';
import {useAppTheme} from '@hooks';
import {useBooking, useCancelBooking} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {formatCurrency, fullName} from '@utils';
import {spacing} from '@theme';

export const BookingDetailScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'BookingDetail'>>();
  const bookingQuery = useBooking(route.params.bookingId);
  const cancelBooking = useCancelBooking();
  const booking = bookingQuery.data;

  if (bookingQuery.isLoading) {
    return <AppLoader />;
  }

  if (!booking) {
    return (
      <EmptyState
        title="Booking not found"
        actionLabel="Go back"
        onAction={() => navigation.goBack()}
      />
    );
  }

  const nanny = booking.nanny;
  const canCancel =
    booking.status === 'pending' || booking.status === 'confirmed';

  const onCancel = () => {
    Alert.alert('Cancel booking?', 'This cannot be undone.', [
      {text: 'Keep', style: 'cancel'},
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: async () => {
          await cancelBooking.mutateAsync(booking.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScreenTemplate title="Booking details" onBack={() => navigation.goBack()}>
      <View style={styles.header}>
        <AppAvatar
          uri={nanny?.avatarUrl}
          firstName={nanny?.firstName}
          lastName={nanny?.lastName}
          size={64}
        />
        <View style={styles.headerText}>
          <AppText variant="headline">
            {nanny ? fullName(nanny.firstName, nanny.lastName) : 'Caregiver'}
          </AppText>
          <Badge label={BOOKING_STATUS_LABELS[booking.status]} />
        </View>
      </View>

      <DetailRow
        label="Date"
        value={format(parseISO(booking.date), 'EEEE, MMM d, yyyy')}
      />
      <DetailRow
        label="Time"
        value={`${booking.startTime} – ${booking.endTime}`}
      />
      <DetailRow label="Address" value={booking.address} />
      <DetailRow label="Total" value={formatCurrency(booking.totalAmount)} />
      {booking.notes ? <DetailRow label="Notes" value={booking.notes} /> : null}

      {nanny ? (
        <AppButton
          label="Message caregiver"
          mode="outlined"
          style={styles.action}
          onPress={() =>
            navigation.navigate('Chat', {
              conversationId: 'conv-1',
              title: fullName(nanny.firstName, nanny.lastName),
            })
          }
        />
      ) : null}

      {canCancel ? (
        <AppButton
          label="Cancel booking"
          mode="text"
          textColor={theme.custom.error}
          loading={cancelBooking.isPending}
          onPress={onCancel}
        />
      ) : null}
    </ScreenTemplate>
  );
};

const DetailRow: React.FC<{label: string; value: string}> = ({label, value}) => {
  const {theme} = useAppTheme();
  return (
    <View style={styles.row}>
      <AppText variant="label" color={theme.custom.muted}>
        {label}
      </AppText>
      <AppText variant="body">{value}</AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xxl,
    alignItems: 'center',
  },
  headerText: {
    flex: 1,
    gap: spacing.sm,
  },
  row: {
    marginBottom: spacing.lg,
    gap: 4,
  },
  action: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
});

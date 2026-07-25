import React from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import {format, parseISO} from 'date-fns';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppAvatar, AppButton, AppLoader, AppText, Badge} from '@atoms';
import {ErrorState, EmptyState} from '@molecules';
import {ScreenTemplate} from '@templates';
import {BOOKING_STATUS_LABELS} from '@constants';
import {useAppTheme} from '@hooks';
import {useBooking, useCancelBooking} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {formatCurrency, fullName} from '@utils';
import {radius, spacing} from '@theme';

export const ActiveBookingScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ActiveBooking'>>();
  const bookingQuery = useBooking(route.params.bookingId);
  const cancelBooking = useCancelBooking();
  const booking = bookingQuery.data;
  const nanny = booking?.nanny;

  if (bookingQuery.isLoading) {
    return <AppLoader />;
  }

  if (bookingQuery.isError) {
    return (
      <ScreenTemplate title="Active booking" onBack={() => navigation.goBack()}>
        <ErrorState onRetry={() => bookingQuery.refetch()} />
      </ScreenTemplate>
    );
  }

  if (!booking) {
    return (
      <ScreenTemplate title="Active booking" onBack={() => navigation.goBack()}>
        <EmptyState
          title="Booking not found"
          actionLabel="Go back"
          onAction={() => navigation.goBack()}
        />
      </ScreenTemplate>
    );
  }

  const canCancel =
    booking.status === 'pending' || booking.status === 'confirmed';
  const isActive =
    booking.status === 'pending' ||
    booking.status === 'confirmed' ||
    booking.status === 'in_progress';

  return (
    <ScreenTemplate
      title="Active booking"
      subtitle={isActive ? 'In progress with your caregiver' : 'Booking details'}
      onBack={() => navigation.goBack()}
      largeHeader>
      <View
        style={[
          styles.statusCard,
          {backgroundColor: theme.custom.primaryContainer},
        ]}>
        <Badge label={BOOKING_STATUS_LABELS[booking.status]} tone="primary" />
        <AppText variant="headline" style={styles.statusTitle}>
          {format(parseISO(booking.date), 'EEEE, MMM d')}
        </AppText>
        <AppText color={theme.custom.primary} weight="600">
          {booking.startTime} – {booking.endTime}
        </AppText>
      </View>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.custom.card,
            borderColor: theme.custom.border,
          },
        ]}>
        <View style={styles.nannyRow}>
          <AppAvatar
            uri={nanny?.avatarUrl}
            firstName={nanny?.firstName}
            lastName={nanny?.lastName}
            size={56}
          />
          <View style={styles.nannyText}>
            <AppText variant="title">
              {nanny ? fullName(nanny.firstName, nanny.lastName) : 'Caregiver'}
            </AppText>
            <AppText variant="bodySmall" color={theme.custom.muted}>
              {formatCurrency(booking.totalAmount)} total
            </AppText>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Icon name="map-marker-outline" size={18} color={theme.custom.muted} />
          <AppText variant="bodySmall" style={styles.infoText}>
            {booking.address}
          </AppText>
        </View>
        {booking.notes ? (
          <View style={styles.infoRow}>
            <Icon name="note-outline" size={18} color={theme.custom.muted} />
            <AppText variant="bodySmall" style={styles.infoText}>
              {booking.notes}
            </AppText>
          </View>
        ) : null}
      </View>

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

      <AppButton
        label="View booking details"
        mode="text"
        onPress={() =>
          navigation.navigate('BookingDetail', {bookingId: booking.id})
        }
      />

      {canCancel ? (
        <AppButton
          label="Cancel booking"
          mode="text"
          textColor={theme.custom.error}
          loading={cancelBooking.isPending}
          onPress={() =>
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
            ])
          }
        />
      ) : null}
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  statusCard: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  statusTitle: {
    marginTop: spacing.xs,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  nannyRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  nannyText: {
    flex: 1,
    gap: 2,
  },
  infoRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
  },
  action: {
    marginBottom: spacing.sm,
  },
});

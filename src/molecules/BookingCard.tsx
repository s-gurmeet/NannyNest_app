import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {format, parseISO} from 'date-fns';
import {AppAvatar, AppText, Badge} from '@atoms';
import {useAppTheme} from '@hooks';
import {Booking} from '@models';
import {BOOKING_STATUS_LABELS} from '@constants';
import {formatCurrency, fullName} from '@utils';
import {radius, shadows, spacing} from '@theme';

const statusTone = (
  status: Booking['status'],
): 'primary' | 'success' | 'warning' | 'muted' => {
  switch (status) {
    case 'confirmed':
    case 'completed':
      return 'success';
    case 'pending':
      return 'warning';
    case 'cancelled':
      return 'muted';
    default:
      return 'primary';
  }
};

interface BookingCardProps {
  booking: Booking;
  onPress: () => void;
}

export const BookingCard: React.FC<BookingCardProps> = React.memo(
  ({booking, onPress}) => {
    const {theme} = useAppTheme();
    const nanny = booking.nanny;

    return (
      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          styles.card,
          shadows.card,
          {
            backgroundColor: theme.custom.card,
            opacity: pressed ? 0.94 : 1,
          },
        ]}>
        <View style={styles.header}>
          <AppAvatar
            uri={nanny?.avatarUrl}
            firstName={nanny?.firstName}
            lastName={nanny?.lastName}
            size={52}
          />
          <View style={styles.headerText}>
            <AppText variant="title" numberOfLines={1}>
              {nanny ? fullName(nanny.firstName, nanny.lastName) : 'Caregiver'}
            </AppText>
            <AppText variant="bodySmall" color={theme.custom.muted}>
              {format(parseISO(booking.date), 'EEE, MMM d')} · {booking.startTime}
              –{booking.endTime}
            </AppText>
          </View>
          <Badge
            label={BOOKING_STATUS_LABELS[booking.status]}
            tone={statusTone(booking.status)}
          />
        </View>
        <View style={styles.footer}>
          <View style={styles.address}>
            <Icon
              name="map-marker-outline"
              size={16}
              color={theme.custom.muted}
            />
            <AppText
              variant="bodySmall"
              color={theme.custom.muted}
              numberOfLines={1}
              style={styles.addressText}>
              {booking.address}
            </AppText>
          </View>
          <AppText variant="bodySmall" weight="700" color={theme.custom.primary}>
            {formatCurrency(booking.totalAmount)}
          </AppText>
        </View>
      </Pressable>
    );
  },
);

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radius.xl,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  address: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  addressText: {
    flex: 1,
  },
});

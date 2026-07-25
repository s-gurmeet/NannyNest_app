import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppButton, AppLoader, AppText} from '@atoms';
import {ErrorState} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {useBooking} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {formatCurrency} from '@utils';
import {radius, spacing} from '@theme';

export const BookingSuccessScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'BookingSuccess'>>();
  const {bookingId, paymentId, amount, method} = route.params;
  const bookingQuery = useBooking(bookingId);
  const scale = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withSpring(1, {damping: 12, stiffness: 140});
  }, [scale]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  if (bookingQuery.isLoading) {
    return <AppLoader />;
  }

  if (bookingQuery.isError) {
    return (
      <ScreenTemplate title="Booking confirmed">
        <ErrorState onRetry={() => bookingQuery.refetch()} />
      </ScreenTemplate>
    );
  }

  return (
    <ScreenTemplate title="Booking confirmed">
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.iconWrap,
            iconStyle,
            {backgroundColor: `${theme.custom.success}22`},
          ]}>
          <Icon name="check-circle" size={64} color={theme.custom.success} />
        </Animated.View>
        <AppText variant="displayMedium" align="center">
          Payment successful
        </AppText>
        <AppText
          variant="body"
          color={theme.custom.muted}
          align="center"
          style={styles.copy}>
          Your sitting is booked. Track it anytime from Active Booking.
        </AppText>
      </View>

      <View
        style={[
          styles.receipt,
          {
            backgroundColor: theme.custom.card,
            borderColor: theme.custom.border,
          },
        ]}>
        <Row label="Amount paid" value={formatCurrency(amount)} />
        <Row label="Payment ID" value={paymentId} />
        <Row label="Method" value={method.toUpperCase()} />
        <Row label="Booking ID" value={bookingId} />
      </View>

      <AppButton
        label="View active booking"
        onPress={() => navigation.replace('ActiveBooking', {bookingId})}
      />
      <AppButton
        label="Back to home"
        mode="text"
        onPress={() => navigation.navigate('MainTabs', {screen: 'Home'})}
        style={styles.secondary}
      />
    </ScreenTemplate>
  );
};

const Row: React.FC<{label: string; value: string}> = ({label, value}) => {
  const {theme} = useAppTheme();
  return (
    <View style={styles.row}>
      <AppText variant="bodySmall" color={theme.custom.muted}>
        {label}
      </AppText>
      <AppText variant="bodySmall" weight="600" style={styles.value}>
        {value}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
    gap: spacing.sm,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  copy: {
    maxWidth: 300,
  },
  receipt: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    marginBottom: spacing.xxl,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  value: {
    flex: 1,
    textAlign: 'right',
  },
  secondary: {
    marginTop: spacing.sm,
  },
});

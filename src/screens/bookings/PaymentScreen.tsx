import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AppButton, AppText} from '@atoms';
import {BookingSummaryCard, ErrorState} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {
  getErrorMessage,
  useCreateBooking,
  useCreatePaymentOrder,
  useNanny,
} from '@hooks/queries';
import {paymentApi} from '@services/api';
import {RootStackParamList} from '@navigation/types';
import {formatCurrency} from '@utils';
import {radius, spacing} from '@theme';

const METHODS = [
  {id: 'upi', label: 'UPI', icon: 'cellphone'},
  {id: 'card', label: 'Card', icon: 'credit-card-outline'},
  {id: 'netbanking', label: 'Netbanking', icon: 'bank-outline'},
] as const;

export const PaymentScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Payment'>>();
  const {draft} = route.params;
  const nannyQuery = useNanny(draft.nannyId);
  const createBooking = useCreateBooking();
  const createOrder = useCreatePaymentOrder();

  const [method, setMethod] = useState<(typeof METHODS)[number]['id']>('upi');
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pulse = useSharedValue(1);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
  }));

  const onPay = async () => {
    setError(null);
    setPaying(true);
    pulse.value = withRepeat(withTiming(0.45, {duration: 600}), -1, true);
    try {
      const order = await createOrder.mutateAsync({
        amount: draft.total,
        currency: 'USD',
      });

      // Live: hand order.keyId / order.orderId to Razorpay Checkout SDK.
      // Mock / staging: continue with server verify + booking create.
      const paymentId = `pay_${Date.now()}`;
      await paymentApi.verify({
        orderId: order.orderId,
        paymentId,
        signature: 'mock_signature',
      });

      const booking = await createBooking.mutateAsync({
        nannyId: draft.nannyId,
        date: draft.date,
        startTime: draft.startTime,
        endTime: draft.endTime,
        address: draft.address,
        notes: draft.notes,
        couponCode: draft.couponCode,
        discountAmount: draft.discountAmount,
        paymentId,
      });

      navigation.replace('BookingSuccess', {
        bookingId: booking.id,
        paymentId,
        amount: draft.total,
        method,
      });
    } catch (err) {
      setError(getErrorMessage(err, 'Payment failed'));
    } finally {
      setPaying(false);
      pulse.value = 1;
    }
  };

  return (
    <ScreenTemplate
      title="Razorpay"
      subtitle="Secure checkout"
      onBack={paying ? undefined : () => navigation.goBack()}>
      <View style={styles.brand}>
        <AppText variant="title" color="#FFFFFF">
          Razorpay
        </AppText>
        <AppText variant="bodySmall" color="rgba(255,255,255,0.8)">
          NannyNest · Order #{draft.nannyId.slice(-4).toUpperCase()}
        </AppText>
        <AppText variant="displayMedium" color="#FFFFFF" style={styles.amount}>
          {formatCurrency(draft.total)}
        </AppText>
      </View>

      <BookingSummaryCard draft={draft} nanny={nannyQuery.data} />

      <AppText variant="title" style={styles.section}>
        Payment method
      </AppText>
      <View style={styles.methods}>
        {METHODS.map(item => {
          const selected = method === item.id;
          return (
            <Pressable
              key={item.id}
              disabled={paying}
              onPress={() => setMethod(item.id)}
              style={[
                styles.method,
                {
                  borderColor: selected
                    ? theme.custom.primary
                    : theme.custom.border,
                  backgroundColor: selected
                    ? theme.custom.primaryContainer
                    : theme.custom.card,
                },
              ]}>
              <Icon
                name={item.icon}
                size={22}
                color={selected ? theme.custom.primary : theme.custom.onSurface}
              />
              <AppText
                variant="bodySmall"
                weight="600"
                color={selected ? theme.custom.primary : theme.custom.onSurface}>
                {item.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {error ? (
        <ErrorState
          title="Payment failed"
          description={error}
          onRetry={onPay}
        />
      ) : null}

      {paying ? (
        <Animated.View style={[styles.processing, pulseStyle]}>
          <AppText align="center" color={theme.custom.muted}>
            Processing with Razorpay…
          </AppText>
        </Animated.View>
      ) : null}

      <AppButton
        label={paying ? 'Please wait…' : `Pay ${formatCurrency(draft.total)}`}
        onPress={onPay}
        loading={paying}
        disabled={paying}
      />
      <AppText
        variant="caption"
        color={theme.custom.muted}
        align="center"
        style={styles.secure}>
        Mock Razorpay checkout · no real charge
      </AppText>
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  brand: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    backgroundColor: '#072654',
  },
  amount: {
    marginTop: spacing.md,
  },
  section: {
    marginBottom: spacing.sm,
  },
  methods: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  method: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  processing: {
    marginBottom: spacing.md,
  },
  secure: {
    marginTop: spacing.md,
  },
});

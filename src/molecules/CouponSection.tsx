import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {AppButton, AppInput, AppText, Badge} from '@atoms';
import {useAppTheme} from '@hooks';
import {Coupon} from '@models';
import {mockCoupons} from '../services/mock/booking';
import {radius, spacing} from '@theme';

interface CouponSectionProps {
  appliedCode?: string;
  discountAmount?: number;
  error?: string;
  onApply: (code: string) => void;
  onClear: () => void;
}

export const CouponSection: React.FC<CouponSectionProps> = ({
  appliedCode,
  discountAmount = 0,
  error,
  onApply,
  onClear,
}) => {
  const {theme} = useAppTheme();
  const [code, setCode] = useState(appliedCode ?? '');

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.custom.card,
          borderColor: theme.custom.border,
        },
      ]}>
      <AppText variant="title">Coupons</AppText>
      <AppText variant="bodySmall" color={theme.custom.muted} style={styles.hint}>
        Have a promo code? Apply it before checkout.
      </AppText>

      <View style={styles.row}>
        <View style={styles.input}>
          <AppInput
            label="Coupon code"
            value={code}
            autoCapitalize="characters"
            onChangeText={setCode}
            disabled={Boolean(appliedCode && discountAmount > 0)}
          />
        </View>
        {appliedCode && discountAmount > 0 ? (
          <AppButton
            label="Remove"
            mode="outlined"
            fullWidth={false}
            style={styles.action}
            onPress={() => {
              setCode('');
              onClear();
            }}
          />
        ) : (
          <AppButton
            label="Apply"
            fullWidth={false}
            style={styles.action}
            onPress={() => onApply(code.trim())}
          />
        )}
      </View>

      {error ? (
        <AppText variant="bodySmall" color={theme.custom.error}>
          {error}
        </AppText>
      ) : null}
      {appliedCode && discountAmount > 0 ? (
        <View style={styles.applied}>
          <Badge label={`${appliedCode} applied`} tone="success" />
          <AppText variant="bodySmall" color={theme.custom.success}>
            You save ${discountAmount}
          </AppText>
        </View>
      ) : null}

      <AppText variant="label" color={theme.custom.muted} style={styles.suggest}>
        Try these
      </AppText>
      <View style={styles.chips}>
        {mockCoupons.map((coupon: Coupon) => (
          <Pressable
            key={coupon.code}
            onPress={() => {
              setCode(coupon.code);
              onApply(coupon.code);
            }}
            style={[
              styles.chip,
              {backgroundColor: theme.custom.surfaceVariant},
            ]}>
            <AppText variant="bodySmall" weight="600">
              {coupon.code}
            </AppText>
            <AppText variant="caption" color={theme.custom.muted}>
              {coupon.label}
            </AppText>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.xs,
  },
  hint: {
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
  },
  action: {
    marginTop: 6,
    minWidth: 96,
  },
  applied: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  suggest: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minWidth: 100,
  },
});

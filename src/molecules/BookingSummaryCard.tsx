import React from 'react';
import {StyleSheet, View} from 'react-native';
import {format, parseISO} from 'date-fns';
import {AppAvatar, AppText, Divider} from '@atoms';
import {useAppTheme} from '@hooks';
import {BookingDraft, Nanny} from '@models';
import {formatCurrency, fullName} from '@utils';
import {radius, spacing} from '@theme';

interface BookingSummaryCardProps {
  draft: BookingDraft;
  nanny?: Nanny | null;
}

export const BookingSummaryCard: React.FC<BookingSummaryCardProps> = ({
  draft,
  nanny,
}) => {
  const {theme} = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.custom.card,
          borderColor: theme.custom.border,
        },
      ]}>
      {nanny ? (
        <View style={styles.nannyRow}>
          <AppAvatar
            uri={nanny.avatarUrl}
            firstName={nanny.firstName}
            lastName={nanny.lastName}
            size={48}
          />
          <View style={styles.nannyText}>
            <AppText variant="title">
              {fullName(nanny.firstName, nanny.lastName)}
            </AppText>
            <AppText variant="bodySmall" color={theme.custom.muted}>
              {formatCurrency(draft.hourlyRate)}/hr · {draft.hours} hrs
            </AppText>
          </View>
        </View>
      ) : null}

      <Divider style={styles.divider} />

      <Row label="Date" value={format(parseISO(draft.date), 'EEE, MMM d, yyyy')} />
      <Row label="Time" value={`${draft.startTime} – ${draft.endTime}`} />
      <Row label="Address" value={draft.address} />
      {draft.notes ? <Row label="Notes" value={draft.notes} /> : null}

      <Divider style={styles.divider} />

      <Row label="Subtotal" value={formatCurrency(draft.subtotal)} />
      {draft.discountAmount > 0 ? (
        <Row
          label={`Discount${draft.couponCode ? ` (${draft.couponCode})` : ''}`}
          value={`−${formatCurrency(draft.discountAmount)}`}
          valueColor={theme.custom.success}
        />
      ) : null}
      <Row
        label="Total"
        value={formatCurrency(draft.total)}
        bold
        valueColor={theme.custom.primary}
      />
    </View>
  );
};

const Row: React.FC<{
  label: string;
  value: string;
  bold?: boolean;
  valueColor?: string;
}> = ({label, value, bold, valueColor}) => {
  const {theme} = useAppTheme();
  return (
    <View style={styles.row}>
      <AppText
        variant={bold ? 'title' : 'bodySmall'}
        color={theme.custom.muted}
        style={styles.label}>
        {label}
      </AppText>
      <AppText
        variant={bold ? 'title' : 'bodySmall'}
        weight={bold ? '700' : '500'}
        color={valueColor ?? theme.custom.onSurface}
        style={styles.value}>
        {value}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.lg,
    marginBottom: spacing.lg,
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
  divider: {
    marginVertical: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  label: {
    flexShrink: 0,
  },
  value: {
    flex: 1,
    textAlign: 'right',
  },
});

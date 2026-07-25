import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {AppText} from '@atoms';
import {useAppTheme} from '@hooks';
import {TimeSlot} from '@models';
import {radius, spacing} from '@theme';

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedStart?: string;
  selectedEnd?: string;
  onSelect: (slot: TimeSlot) => void;
  emptyMessage?: string;
}

export const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({
  slots,
  selectedStart,
  selectedEnd,
  onSelect,
  emptyMessage = 'Pick an available date to see time slots.',
}) => {
  const {theme} = useAppTheme();

  if (!slots.length) {
    return (
      <View
        style={[
          styles.empty,
          {backgroundColor: theme.custom.surfaceVariant},
        ]}>
        <AppText color={theme.custom.muted} align="center">
          {emptyMessage}
        </AppText>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      {slots.map(slot => {
        const selected =
          selectedStart === slot.startTime && selectedEnd === slot.endTime;
        return (
          <Pressable
            key={slot.id}
            onPress={() => onSelect(slot)}
            style={[
              styles.slot,
              {
                borderColor: selected
                  ? theme.custom.primary
                  : theme.custom.border,
                backgroundColor: selected
                  ? theme.custom.primary
                  : theme.custom.card,
              },
            ]}>
            <AppText
              variant="bodySmall"
              weight={selected ? '700' : '500'}
              color={selected ? theme.custom.onPrimary : theme.custom.onSurface}>
              {slot.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  slot: {
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    minWidth: '22%',
    alignItems: 'center',
  },
  empty: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
});

import React, {useMemo, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppText} from '@atoms';
import {useAppTheme} from '@hooks';
import {radius, shadows, spacing} from '@theme';

interface AvailabilityCalendarProps {
  availableDates: string[];
  selectedDate?: string;
  onSelectDate: (date: string) => void;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  availableDates,
  selectedDate,
  onSelectDate,
}) => {
  const {theme} = useAppTheme();
  const [month, setMonth] = useState(() =>
    selectedDate ? parseISO(selectedDate) : new Date(),
  );

  const availableSet = useMemo(() => new Set(availableDates), [availableDates]);

  const weeks = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), {weekStartsOn: 0});
    const end = endOfWeek(endOfMonth(month), {weekStartsOn: 0});
    const days = eachDayOfInterval({start, end});
    const rows: Date[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      rows.push(days.slice(i, i + 7));
    }
    return rows;
  }, [month]);

  return (
    <View
      style={[
        styles.card,
        shadows.card,
        {backgroundColor: theme.custom.card},
      ]}>
      <View style={styles.header}>
        <Pressable
          onPress={() => setMonth(prev => addMonths(prev, -1))}
          hitSlop={8}
          style={[styles.navBtn, {backgroundColor: theme.custom.surfaceVariant}]}>
          <Icon name="chevron-left" size={22} color={theme.custom.onSurface} />
        </Pressable>
        <AppText variant="title">{format(month, 'MMMM')}</AppText>
        <Pressable
          onPress={() => setMonth(prev => addMonths(prev, 1))}
          hitSlop={8}
          style={[styles.navBtn, {backgroundColor: theme.custom.surfaceVariant}]}>
          <Icon name="chevron-right" size={22} color={theme.custom.onSurface} />
        </Pressable>
      </View>

      <View style={styles.weekRow}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((label, index) => (
          <AppText
            key={`${label}-${index}`}
            variant="caption"
            color={theme.custom.muted}
            align="center"
            style={styles.dayLabel}>
            {label}
          </AppText>
        ))}
      </View>

      {weeks.map((week, wi) => (
        <View key={`w-${wi}`} style={styles.weekRow}>
          {week.map(day => {
            const key = format(day, 'yyyy-MM-dd');
            const inMonth = isSameMonth(day, month);
            const available = availableSet.has(key);
            const selected = selectedDate
              ? isSameDay(day, parseISO(selectedDate))
              : false;
            const today = isToday(day);

            return (
              <Pressable
                key={key}
                disabled={!available || !inMonth}
                onPress={() => onSelectDate(key)}
                style={[
                  styles.dayCell,
                  selected && {
                    backgroundColor: theme.custom.primary,
                  },
                  !selected && today && inMonth && styles.todayCell,
                  !selected &&
                    today &&
                    inMonth && {
                      borderColor: theme.custom.primary,
                    },
                ]}>
                <AppText
                  variant="bodySmall"
                  align="center"
                  weight={selected || available ? '700' : '400'}
                  color={
                    !inMonth
                      ? theme.custom.border
                      : selected
                        ? theme.custom.onPrimary
                        : available
                          ? theme.custom.onSurface
                          : theme.custom.muted
                  }>
                  {format(day, 'd')}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  navBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  dayLabel: {
    flex: 1,
  },
  dayCell: {
    flex: 1,
    aspectRatio: 1,
    maxHeight: 42,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  todayCell: {
    borderWidth: 1.5,
  },
});

import React, {useEffect, useMemo, useState} from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Chip} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppButton, AppText, Divider} from '@atoms';
import {useAppTheme} from '@hooks';
import {NannyFilters} from '@models';
import {layout, radius, spacing} from '@theme';

const CITIES = ['San Francisco', 'Oakland', 'Berkeley'];
const RATE_PRESETS = [
  {id: 'any', label: 'Any', min: undefined, max: undefined},
  {id: 'budget', label: 'Under $28', min: undefined, max: 28},
  {id: 'mid', label: '$28–$32', min: 28, max: 32},
  {id: 'premium', label: '$32+', min: 32, max: undefined},
] as const;
const RATING_PRESETS = [
  {id: 'any', label: 'Any', value: undefined},
  {id: '45', label: '4.5+', value: 4.5},
  {id: '48', label: '4.8+', value: 4.8},
  {id: '50', label: '5.0', value: 5},
] as const;

export const defaultSearchFilters: NannyFilters = {
  city: undefined,
  minRate: undefined,
  maxRate: undefined,
  minRating: undefined,
  availableOnly: false,
  verifiedOnly: false,
};

interface FilterBottomSheetProps {
  visible: boolean;
  initialFilters?: NannyFilters;
  onClose: () => void;
  onApply: (filters: NannyFilters) => void;
}

export const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  visible,
  initialFilters,
  onClose,
  onApply,
}) => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const [filters, setFilters] = useState<NannyFilters>({
    ...defaultSearchFilters,
    ...initialFilters,
  });
  const [mounted, setMounted] = useState(visible);
  const progress = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      setFilters({...defaultSearchFilters, ...initialFilters});
      progress.value = withTiming(1, {
        duration: 260,
        easing: Easing.out(Easing.cubic),
      });
      return;
    }
    progress.value = withTiming(
      0,
      {duration: 200, easing: Easing.in(Easing.cubic)},
      finished => {
        if (finished) {
          runOnJS(setMounted)(false);
        }
      },
    );
  }, [visible, initialFilters, progress]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{translateY: (1 - progress.value) * 420}],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: progress.value * 0.45,
  }));

  const activeRateId = useMemo(() => {
    const match = RATE_PRESETS.find(
      item => item.min === filters.minRate && item.max === filters.maxRate,
    );
    return match?.id ?? 'any';
  }, [filters.maxRate, filters.minRate]);

  const activeRatingId = useMemo(() => {
    const match = RATING_PRESETS.find(item => item.value === filters.minRating);
    return match?.id ?? 'any';
  }, [filters.minRating]);

  if (!mounted) {
    return null;
  }

  return (
    <Modal transparent visible={mounted} animationType="none" onRequestClose={onClose}>
      <View style={styles.root}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View
          style={[
            styles.sheet,
            sheetStyle,
            {
              backgroundColor: theme.custom.surface,
              paddingBottom: insets.bottom + spacing.lg,
            },
          ]}>
          <View style={styles.handleRow}>
            <View
              style={[styles.handle, {backgroundColor: theme.custom.border}]}
            />
          </View>

          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Icon name="filter-variant" size={20} color={theme.custom.primary} />
              <AppText variant="label" color={theme.custom.muted}>
                Filter
              </AppText>
            </View>
            <Pressable
              onPress={onClose}
              hitSlop={8}
              style={[
                styles.closeBtn,
                {backgroundColor: theme.custom.surfaceVariant},
              ]}>
              <Icon name="close" size={20} color={theme.custom.onSurface} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}>
            <AppText variant="label" color={theme.custom.muted} style={styles.sectionTitle}>
              City
            </AppText>
            <View style={styles.chips}>
              <Chip
                selected={!filters.city}
                onPress={() => setFilters(prev => ({...prev, city: undefined}))}
                showSelectedOverlay>
                Any
              </Chip>
              {CITIES.map(city => (
                <Chip
                  key={city}
                  selected={filters.city === city}
                  onPress={() => setFilters(prev => ({...prev, city}))}
                  showSelectedOverlay>
                  {city}
                </Chip>
              ))}
            </View>

            <AppText variant="label" color={theme.custom.muted} style={styles.sectionTitle}>
              Hourly rate
            </AppText>
            <View style={styles.chips}>
              {RATE_PRESETS.map(item => (
                <Chip
                  key={item.id}
                  selected={activeRateId === item.id}
                  onPress={() =>
                    setFilters(prev => ({
                      ...prev,
                      minRate: item.min,
                      maxRate: item.max,
                    }))
                  }
                  showSelectedOverlay>
                  {item.label}
                </Chip>
              ))}
            </View>

            <AppText variant="label" color={theme.custom.muted} style={styles.sectionTitle}>
              Minimum rating
            </AppText>
            <View style={styles.chips}>
              {RATING_PRESETS.map(item => (
                <Chip
                  key={item.id}
                  selected={activeRatingId === item.id}
                  onPress={() =>
                    setFilters(prev => ({...prev, minRating: item.value}))
                  }
                  showSelectedOverlay>
                  {item.label}
                </Chip>
              ))}
            </View>

            <Divider style={styles.divider} />

            <View style={styles.toggleRow}>
              <View style={styles.toggleText}>
                <AppText variant="title">Available only</AppText>
                <AppText variant="bodySmall" color={theme.custom.muted}>
                  Show caregivers open for new bookings
                </AppText>
              </View>
              <Switch
                value={Boolean(filters.availableOnly)}
                onValueChange={value =>
                  setFilters(prev => ({...prev, availableOnly: value}))
                }
                trackColor={{
                  false: theme.custom.border,
                  true: theme.custom.secondary,
                }}
                thumbColor={theme.custom.surface}
              />
            </View>

            <View style={styles.toggleRow}>
              <View style={styles.toggleText}>
                <AppText variant="title">Verified only</AppText>
                <AppText variant="bodySmall" color={theme.custom.muted}>
                  Background-checked nannies
                </AppText>
              </View>
              <Switch
                value={Boolean(filters.verifiedOnly)}
                onValueChange={value =>
                  setFilters(prev => ({...prev, verifiedOnly: value}))
                }
                trackColor={{
                  false: theme.custom.border,
                  true: theme.custom.secondary,
                }}
                thumbColor={theme.custom.surface}
              />
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <AppButton
              label="Reset"
              mode="outlined"
              fullWidth={false}
              style={styles.resetBtn}
              onPress={() => setFilters({...defaultSearchFilters})}
            />
            <AppButton
              label="APPLY"
              fullWidth={false}
              style={styles.applyBtn}
              onPress={() => {
                onApply(filters);
                onClose();
              }}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export const countActiveFilters = (filters: NannyFilters): number => {
  let count = 0;
  if (filters.city) {
    count += 1;
  }
  if (filters.minRate != null || filters.maxRate != null) {
    count += 1;
  }
  if (filters.minRating != null) {
    count += 1;
  }
  if (filters.availableOnly) {
    count += 1;
  }
  if (filters.verifiedOnly) {
    count += 1;
  }
  return count;
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  sheet: {
    maxHeight: '88%',
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    paddingHorizontal: layout.screenPadding,
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingBottom: spacing.lg,
    gap: spacing.xs,
  },
  sectionTitle: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  divider: {
    marginVertical: spacing.lg,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  toggleText: {
    flex: 1,
    gap: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.md,
  },
  resetBtn: {
    flex: 1,
  },
  applyBtn: {
    flex: 2,
  },
});

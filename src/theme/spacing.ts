import {Platform, ViewStyle} from 'react-native';

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 56,
} as const;

/** Softer, larger radii to match the premium mockups. */
export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 32,
  full: 999,
} as const;

export const layout = {
  screenPadding: spacing.xl,
  maxContentWidth: 560,
  headerHeight: 56,
  tabBarHeight: 68,
  hitSlop: {top: 8, bottom: 8, left: 8, right: 8},
} as const;

/** Soft floating elevation used on cards & sheets. */
export const shadows = {
  soft: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#134437',
      shadowOffset: {width: 0, height: 8},
      shadowOpacity: 0.08,
      shadowRadius: 20,
    },
    android: {
      elevation: 3,
    },
    default: {},
  })!,
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#134437',
      shadowOffset: {width: 0, height: 6},
      shadowOpacity: 0.07,
      shadowRadius: 16,
    },
    android: {
      elevation: 2,
    },
    default: {},
  })!,
  elevated: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#134437',
      shadowOffset: {width: 0, height: 12},
      shadowOpacity: 0.12,
      shadowRadius: 28,
    },
    android: {
      elevation: 6,
    },
    default: {},
  })!,
} as const;

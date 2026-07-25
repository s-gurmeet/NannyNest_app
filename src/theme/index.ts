import {
  MD3DarkTheme,
  MD3LightTheme,
  configureFonts,
  MD3Theme,
} from 'react-native-paper';
import {AppColors, darkColors, lightColors} from './colors';
import {typography, fontFamilies} from './typography';
import {layout, radius, shadows, spacing} from './spacing';

const fontConfig = {
  fontFamily: fontFamilies.regular,
} as const;

export const createAppTheme = (
  isDark: boolean,
): MD3Theme & {custom: AppColors} => {
  const colors = isDark ? darkColors : lightColors;
  const base = isDark ? MD3DarkTheme : MD3LightTheme;

  return {
    ...base,
    dark: isDark,
    roundness: radius.full,
    fonts: configureFonts({config: fontConfig}),
    colors: {
      ...base.colors,
      primary: colors.primary,
      primaryContainer: colors.primaryContainer,
      secondary: colors.secondary,
      secondaryContainer: colors.secondaryContainer,
      background: colors.background,
      surface: colors.surface,
      surfaceVariant: colors.surfaceVariant,
      onPrimary: colors.onPrimary,
      onSecondary: colors.onSecondary,
      onBackground: colors.onBackground,
      onSurface: colors.onSurface,
      onSurfaceVariant: colors.onSurfaceVariant,
      outline: colors.outline,
      error: colors.error,
      elevation: colors.elevation,
      backdrop: colors.backdrop,
    },
    custom: colors,
  };
};

export type AppTheme = ReturnType<typeof createAppTheme>;

export {
  darkColors,
  lightColors,
  typography,
  spacing,
  radius,
  layout,
  shadows,
  fontFamilies,
};
export type {AppColors};

import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppText, IconButton} from '@atoms';
import {useAppTheme} from '@hooks';
import {layout, radius, spacing} from '@theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  large?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightAction,
  large = false,
}) => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + spacing.sm,
          backgroundColor: theme.custom.background,
        },
      ]}>
      <View style={styles.row}>
        {onBack ? (
          <IconButton name="arrow-left" onPress={onBack} background />
        ) : (
          <View style={styles.spacer} />
        )}
        {!large ? (
          <AppText variant="title" style={styles.centerTitle} numberOfLines={1}>
            {title}
          </AppText>
        ) : (
          <View style={styles.flex} />
        )}
        <View style={styles.right}>{rightAction}</View>
      </View>
      {large ? (
        <View style={styles.largeBlock}>
          <AppText variant="displayMedium">{title}</AppText>
          {subtitle ? (
            <AppText variant="body" color={theme.custom.muted}>
              {subtitle}
            </AppText>
          ) : null}
        </View>
      ) : null}
    </View>
  );
};

interface HomeHeroProps {
  greeting: string;
  name: string;
  onNotifications?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  greeting,
  name,
  onNotifications,
}) => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.hero,
        {
          paddingTop: insets.top + spacing.lg,
          backgroundColor: theme.custom.primary,
        },
      ]}>
      <View style={styles.heroTop}>
        <View>
          <AppText variant="bodySmall" color="rgba(255,255,255,0.8)">
            {greeting}
          </AppText>
          <AppText variant="displayMedium" color="#FFFFFF">
            {name}
          </AppText>
        </View>
        <IconButton name="bell-outline" color="#FFFFFF" onPress={onNotifications} />
      </View>
      <AppText variant="body" color="rgba(255,255,255,0.9)" style={styles.heroCopy}>
        Trusted caregivers ready when you need them.
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: layout.headerHeight - 8,
  },
  centerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  right: {
    minWidth: 40,
    alignItems: 'flex-end',
  },
  spacer: {
    width: 40,
  },
  flex: {
    flex: 1,
  },
  largeBlock: {
    marginTop: spacing.sm,
    gap: 4,
  },
  hero: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.huge,
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroCopy: {
    marginTop: spacing.md,
    maxWidth: 280,
  },
});

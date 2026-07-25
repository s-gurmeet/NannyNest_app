import React from 'react';
import {Image, ImageStyle, StyleSheet, View, ViewStyle} from 'react-native';
import {Avatar} from 'react-native-paper';
import {useAppTheme} from '@hooks';
import {AppText} from './AppText';
import {getInitials} from '@utils';

interface AppAvatarProps {
  uri?: string;
  firstName?: string;
  lastName?: string;
  size?: number;
  style?: ImageStyle | ViewStyle;
}

export const AppAvatar: React.FC<AppAvatarProps> = ({
  uri,
  firstName,
  lastName,
  size = 48,
  style,
}) => {
  const {theme} = useAppTheme();
  const initials = getInitials(firstName, lastName);

  if (uri) {
    return (
      <Image
        source={{uri}}
        style={[
          styles.image,
          {width: size, height: size, borderRadius: size / 2},
          style as ImageStyle,
        ]}
      />
    );
  }

  return (
    <Avatar.Text
      size={size}
      label={initials}
      style={[{backgroundColor: theme.custom.primaryContainer}, style]}
      labelStyle={[styles.label, {color: theme.custom.primary}]}
    />
  );
};

export const Badge: React.FC<{
  label: string;
  tone?: 'primary' | 'success' | 'warning' | 'muted';
}> = ({label, tone = 'primary'}) => {
  const {theme} = useAppTheme();
  const tones = {
    primary: {
      bg: theme.custom.primaryContainer,
      fg: theme.custom.primary,
    },
    success: {
      bg: `${theme.custom.success}22`,
      fg: theme.custom.success,
    },
    warning: {
      bg: `${theme.custom.warning}22`,
      fg: theme.custom.warning,
    },
    muted: {
      bg: theme.custom.surfaceVariant,
      fg: theme.custom.onSurfaceVariant,
    },
  }[tone];

  return (
    <View style={[styles.badge, {backgroundColor: tones.bg}]}>
      <AppText variant="caption" color={tones.fg} weight="700">
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#CCD5DE',
  },
  label: {
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
});

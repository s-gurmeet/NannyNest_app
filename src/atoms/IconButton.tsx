import React from 'react';
import {Pressable, StyleSheet, View, ViewStyle} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useAppTheme} from '@hooks';
import {radius, spacing} from '@theme';

interface IconButtonProps {
  name: string;
  size?: number;
  color?: string;
  onPress?: () => void;
  style?: ViewStyle;
  background?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  name,
  size = 22,
  color,
  onPress,
  style,
  background = false,
}) => {
  const {theme} = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({pressed}) => [
        styles.base,
        background && {
          backgroundColor: theme.custom.surfaceVariant,
          borderRadius: radius.full,
          padding: spacing.sm,
        },
        pressed && styles.pressed,
        style,
      ]}>
      <Icon name={name} size={size} color={color ?? theme.custom.onSurface} />
    </Pressable>
  );
};

export const Divider: React.FC<{style?: ViewStyle}> = ({style}) => {
  const {theme} = useAppTheme();
  return (
    <View
      style={[
        styles.divider,
        {backgroundColor: theme.custom.border},
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    width: '100%',
  },
});

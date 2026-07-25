import React from 'react';
import {StyleSheet, ViewStyle} from 'react-native';
import {Button, ButtonProps} from 'react-native-paper';
import {radius, shadows, spacing} from '@theme';

export interface AppButtonProps extends Omit<ButtonProps, 'children'> {
  label: string;
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  fullWidth = true,
  containerStyle,
  style,
  contentStyle,
  mode = 'contained',
  ...rest
}) => (
  <Button
    mode={mode}
    style={[
      fullWidth && styles.fullWidth,
      styles.button,
      mode === 'contained' && shadows.soft,
      containerStyle,
      style,
    ]}
    contentStyle={[styles.content, contentStyle]}
    labelStyle={styles.label}
    {...rest}>
    {label}
  </Button>
);

const styles = StyleSheet.create({
  fullWidth: {
    alignSelf: 'stretch',
  },
  button: {
    borderRadius: radius.full,
  },
  content: {
    height: 54,
    paddingHorizontal: spacing.xl,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});

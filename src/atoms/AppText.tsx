import React from 'react';
import {Text, TextProps, TextStyle, View, ViewStyle} from 'react-native';
import {useAppTheme} from '@hooks';
import {typography} from '@theme';

type Variant =
  | 'displayLarge'
  | 'displayMedium'
  | 'headline'
  | 'title'
  | 'body'
  | 'bodySmall'
  | 'label'
  | 'caption';

export interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  weight?: TextStyle['fontWeight'];
}

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  color,
  align,
  weight,
  style,
  children,
  ...rest
}) => {
  const {theme} = useAppTheme();

  return (
    <Text
      style={[
        typography[variant],
        {
          color: color ?? theme.custom.onSurface,
          textAlign: align,
          fontWeight: weight ?? typography[variant].fontWeight,
        },
        style,
      ]}
      {...rest}>
      {children}
    </Text>
  );
};

export const Spacer: React.FC<{size?: number; style?: ViewStyle}> = ({
  size = 16,
  style,
}) => <View style={[{height: size, width: size}, style]} />;

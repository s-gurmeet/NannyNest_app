import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {
  ActivityIndicator,
  HelperText,
  TextInput,
  TextInputProps,
} from 'react-native-paper';
import {radius, spacing} from '@theme';
import {useAppTheme} from '@hooks';

export interface AppInputProps extends TextInputProps {
  errorText?: string;
  containerStyle?: ViewStyle;
}

export const AppInput: React.FC<AppInputProps> = ({
  errorText,
  containerStyle,
  mode = 'outlined',
  ...rest
}) => {
  const {theme} = useAppTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        mode={mode}
        error={Boolean(errorText)}
        outlineColor={theme.custom.border}
        activeOutlineColor={theme.custom.primary}
        outlineStyle={styles.outline}
        style={[
          styles.input,
          {backgroundColor: theme.custom.surfaceVariant},
        ]}
        {...rest}
      />
      {errorText ? (
        <HelperText type="error" visible>
          {errorText}
        </HelperText>
      ) : null}
    </View>
  );
};

export const AppLoader: React.FC<{size?: number | 'small' | 'large'}> = ({
  size = 'large',
}) => {
  const {theme} = useAppTheme();
  return (
    <View style={styles.loader}>
      <ActivityIndicator animating color={theme.custom.primary} size={size} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  input: {
    fontSize: 16,
  },
  outline: {
    borderRadius: radius.lg,
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
});

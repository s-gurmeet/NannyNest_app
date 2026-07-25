import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppButton, AppText} from '@atoms';
import {useAppTheme} from '@hooks';
import {spacing} from '@theme';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  description = 'We couldn’t load this right now. Please try again.',
  onRetry,
  retryLabel = 'Try again',
}) => {
  const {theme} = useAppTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconWrap,
          {backgroundColor: `${theme.custom.error}18`},
        ]}>
        <Icon name="alert-circle-outline" size={36} color={theme.custom.error} />
      </View>
      <AppText variant="headline" align="center">
        {title}
      </AppText>
      <AppText
        variant="body"
        color={theme.custom.muted}
        align="center"
        style={styles.description}>
        {description}
      </AppText>
      {onRetry ? (
        <AppButton
          label={retryLabel}
          onPress={onRetry}
          style={styles.button}
          fullWidth={false}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
    gap: spacing.sm,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  description: {
    maxWidth: 280,
  },
  button: {
    marginTop: spacing.lg,
    minWidth: 160,
  },
});

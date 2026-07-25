import React from 'react';
import {StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppButton, AppText} from '@atoms';
import {useAppTheme} from '@hooks';
import {spacing} from '@theme';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'magnify',
  title,
  description,
  actionLabel,
  onAction,
}) => {
  const {theme} = useAppTheme();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconWrap,
          {backgroundColor: theme.custom.primaryContainer},
        ]}>
        <Icon name={icon} size={36} color={theme.custom.primary} />
      </View>
      <AppText variant="headline" align="center">
        {title}
      </AppText>
      {description ? (
        <AppText
          variant="body"
          color={theme.custom.muted}
          align="center"
          style={styles.description}>
          {description}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <AppButton
          label={actionLabel}
          onPress={onAction}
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

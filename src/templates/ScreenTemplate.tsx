import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppLoader} from '@atoms';
import {ScreenHeader} from '@organisms/ScreenHeader';
import {useAppTheme} from '@hooks';
import {layout, spacing} from '@theme';

interface ScreenTemplateProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  largeHeader?: boolean;
  scroll?: boolean;
  loading?: boolean;
  padded?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  keyboardAvoiding?: boolean;
  footer?: React.ReactNode;
}

export const ScreenTemplate: React.FC<ScreenTemplateProps> = ({
  children,
  title,
  subtitle,
  onBack,
  rightAction,
  largeHeader,
  scroll = true,
  loading,
  padded = true,
  style,
  contentStyle,
  keyboardAvoiding = true,
  footer,
}) => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();

  const body = loading ? (
    <AppLoader />
  ) : scroll ? (
    <ScrollView
      contentContainerStyle={[
        padded && styles.padded,
        {paddingBottom: insets.bottom + spacing.xxxl},
        contentStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    <View
      style={[
        styles.flex,
        padded && styles.padded,
        {paddingBottom: insets.bottom + spacing.md},
        contentStyle,
      ]}>
      {children}
    </View>
  );

  const content = (
    <View style={[styles.flex, {backgroundColor: theme.custom.background}, style]}>
      {title ? (
        <ScreenHeader
          title={title}
          subtitle={subtitle}
          onBack={onBack}
          rightAction={rightAction}
          large={largeHeader}
        />
      ) : null}
      {body}
      {footer}
    </View>
  );

  if (!keyboardAvoiding) {
    return content;
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {content}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: layout.screenPadding,
  },
});

import React, {useState} from 'react';
import {StyleSheet} from 'react-native';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton, AppText} from '@atoms';
import {FormField} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {useForgotPassword} from '@hooks/queries';
import {AuthStackParamList} from '@navigation/types';
import {ForgotPasswordFormValues, forgotPasswordSchema} from '@utils';
import {spacing} from '@theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useAppTheme();
  const forgot = useForgotPassword();
  const [success, setSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const {control, handleSubmit} = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {email: ''},
  });

  const onSubmit = handleSubmit(async values => {
    setFormError(null);
    setSuccess(null);
    try {
      const result = await forgot.mutateAsync(values.email);
      setSuccess(result.message);
    } catch (error) {
      setFormError((error as {message?: string})?.message ?? 'Request failed');
    }
  });

  return (
    <ScreenTemplate
      title="Reset password"
      subtitle="We'll email you a reset link"
      onBack={() => navigation.goBack()}
      largeHeader>
      <FormField
        control={control}
        name="email"
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      {formError ? (
        <AppText variant="bodySmall" color={theme.custom.error} style={styles.message}>
          {formError}
        </AppText>
      ) : null}
      {success ? (
        <AppText
          variant="bodySmall"
          color={theme.custom.success}
          style={styles.message}>
          {success}
        </AppText>
      ) : null}

      <AppButton
        label="Send reset link"
        onPress={onSubmit}
        loading={forgot.isPending}
      />
      <AppButton
        label="Back to sign in"
        mode="text"
        onPress={() => navigation.navigate('Login')}
        style={styles.back}
      />
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  message: {
    marginBottom: spacing.md,
  },
  back: {
    marginTop: spacing.sm,
  },
});

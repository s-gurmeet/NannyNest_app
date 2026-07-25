import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {TextInput} from 'react-native-paper';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton, AppText} from '@atoms';
import {FormField} from '@molecules';
import {ScreenTemplate} from '@templates';
import {DEMO_CREDENTIALS} from '@constants';
import {useAppTheme} from '@hooks';
import {useLogin} from '@hooks/queries';
import {AuthStackParamList} from '@navigation/types';
import {LoginFormValues, loginSchema} from '@utils';
import {spacing} from '@theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useAppTheme();
  const login = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {control, handleSubmit} = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: DEMO_CREDENTIALS.email,
      password: DEMO_CREDENTIALS.password,
    },
  });

  const onSubmit = handleSubmit(async values => {
    setFormError(null);
    try {
      await login.mutateAsync(values);
    } catch (error) {
      const message =
        (error as {message?: string})?.message ?? 'Unable to sign in';
      setFormError(message);
    }
  });

  return (
    <ScreenTemplate largeHeader title="Welcome back" subtitle="Sign in to NannyNest">
      <FormField
        control={control}
        name="email"
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
      />
      <FormField
        control={control}
        name="password"
        label="Password"
        secureTextEntry={!showPassword}
        right={
          <TextInput.Icon
            icon={showPassword ? 'eye-off' : 'eye'}
            onPress={() => setShowPassword(v => !v)}
          />
        }
      />

      <Pressable
        onPress={() => navigation.navigate('ForgotPassword')}
        style={styles.forgot}>
        <AppText variant="bodySmall" color={theme.custom.primary} weight="600">
          Forgot password?
        </AppText>
      </Pressable>

      {formError ? (
        <AppText variant="bodySmall" color={theme.custom.error} style={styles.error}>
          {formError}
        </AppText>
      ) : null}

      <AppButton label="Sign in" onPress={onSubmit} loading={login.isPending} />

      <View style={styles.footer}>
        <AppText variant="body" color={theme.custom.muted}>
          New here?
        </AppText>
        <Pressable onPress={() => navigation.navigate('Register')}>
          <AppText variant="body" color={theme.custom.primary} weight="700">
            {' '}
            Create account
          </AppText>
        </Pressable>
      </View>

      <AppText
        variant="caption"
        color={theme.custom.muted}
        align="center"
        style={styles.demo}>
        Demo: {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
      </AppText>
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: spacing.xl,
  },
  error: {
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xxl,
  },
  demo: {
    marginTop: spacing.xxxl,
  },
});

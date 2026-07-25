import React, {useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {SegmentedButtons} from 'react-native-paper';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppButton, AppText} from '@atoms';
import {FormField} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {useRegister} from '@hooks/queries';
import {AuthStackParamList} from '@navigation/types';
import {RegisterFormValues, registerSchema} from '@utils';
import {spacing} from '@theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useAppTheme();
  const register = useRegister();
  const [formError, setFormError] = useState<string | null>(null);

  const {control, handleSubmit, setValue, watch} = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      role: 'parent',
    },
  });

  const role = watch('role');

  const onSubmit = handleSubmit(async values => {
    setFormError(null);
    try {
      const {confirmPassword: _confirm, ...payload} = values;
      await register.mutateAsync(payload);
    } catch (error) {
      setFormError((error as {message?: string})?.message ?? 'Unable to register');
    }
  });

  return (
    <ScreenTemplate
      title="Create account"
      subtitle="Join NannyNest in a minute"
      onBack={() => navigation.goBack()}
      largeHeader>
      <AppText variant="label" color={theme.custom.muted} style={styles.roleLabel}>
        I am a
      </AppText>
      <SegmentedButtons
        value={role}
        onValueChange={value =>
          setValue('role', value as 'parent' | 'nanny', {shouldValidate: true})
        }
        buttons={[
          {value: 'parent', label: 'Parent'},
          {value: 'nanny', label: 'Nanny'},
        ]}
        style={styles.segment}
      />

      <FormField control={control} name="firstName" label="First name" />
      <FormField control={control} name="lastName" label="Last name" />
      <FormField
        control={control}
        name="email"
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <FormField
        control={control}
        name="phone"
        label="Phone (optional)"
        keyboardType="phone-pad"
      />
      <FormField
        control={control}
        name="password"
        label="Password"
        secureTextEntry
      />
      <FormField
        control={control}
        name="confirmPassword"
        label="Confirm password"
        secureTextEntry
      />

      {formError ? (
        <AppText variant="bodySmall" color={theme.custom.error} style={styles.error}>
          {formError}
        </AppText>
      ) : null}

      <AppButton
        label="Create account"
        onPress={onSubmit}
        loading={register.isPending}
      />

      <View style={styles.footer}>
        <AppText variant="body" color={theme.custom.muted}>
          Already have an account?
        </AppText>
        <Pressable onPress={() => navigation.navigate('Login')}>
          <AppText variant="body" color={theme.custom.primary} weight="700">
            {' '}
            Sign in
          </AppText>
        </Pressable>
      </View>
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  roleLabel: {
    marginBottom: spacing.sm,
  },
  segment: {
    marginBottom: spacing.lg,
  },
  error: {
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xxl,
  },
});

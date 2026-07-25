import React, {useState} from 'react';
import {StyleSheet} from 'react-native';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useNavigation} from '@react-navigation/native';
import {AppButton, AppText} from '@atoms';
import {FormField} from '@molecules';
import {ScreenTemplate} from '@templates';
import {useAuth, useAppTheme} from '@hooks';
import {useUpdateProfile} from '@hooks/queries';
import {ProfileFormValues, profileSchema} from '@utils';
import {spacing} from '@theme';

export const EditProfileScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation = useNavigation();
  const {user} = useAuth();
  const updateProfile = useUpdateProfile();
  const [message, setMessage] = useState<string | null>(null);

  const {control, handleSubmit} = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
    },
  });

  const onSubmit = handleSubmit(async values => {
    setMessage(null);
    await updateProfile.mutateAsync(values);
    setMessage('Profile updated');
  });

  return (
    <ScreenTemplate title="Edit profile" onBack={() => navigation.goBack()}>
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
        label="Phone"
        keyboardType="phone-pad"
      />
      {message ? (
        <AppText color={theme.custom.success} style={styles.message}>
          {message}
        </AppText>
      ) : null}
      <AppButton
        label="Save changes"
        onPress={onSubmit}
        loading={updateProfile.isPending}
      />
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  message: {
    marginBottom: spacing.md,
  },
});

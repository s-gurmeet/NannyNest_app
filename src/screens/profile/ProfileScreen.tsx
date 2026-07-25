import React from 'react';
import {Alert, Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppAvatar, AppButton, AppText, Divider} from '@atoms';
import {useAuth, useAppTheme} from '@hooks';
import {useLogout} from '@hooks/queries';
import {RootStackParamList} from '@navigation/types';
import {fullName} from '@utils';
import {layout, radius, spacing} from '@theme';

const MENU = [
  {id: 'edit', label: 'Edit profile', icon: 'account-edit-outline', route: 'EditProfile'},
  {id: 'favorites', label: 'Favorites', icon: 'heart-outline', route: 'Favorites'},
  {id: 'notifications', label: 'Notifications', icon: 'bell-outline', route: 'Notifications'},
  {id: 'settings', label: 'Settings', icon: 'cog-outline', route: 'Settings'},
] as const;

export const ProfileScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const insets = useSafeAreaInsets();
  const {user} = useAuth();
  const logout = useLogout();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const onLogout = () => {
    Alert.alert('Sign out?', 'You can sign back in anytime.', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: () => logout.mutate(),
      },
    ]);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.custom.background,
          paddingTop: insets.top + spacing.lg,
          paddingBottom: insets.bottom + spacing.lg,
        },
      ]}>
      <View style={styles.header}>
        <AppAvatar
          uri={user?.avatarUrl}
          firstName={user?.firstName}
          lastName={user?.lastName}
          size={88}
        />
        <AppText variant="displayMedium" style={styles.name}>
          {user ? fullName(user.firstName, user.lastName) : 'Guest'}
        </AppText>
        <AppText color={theme.custom.muted}>{user?.email}</AppText>
        <View
          style={[
            styles.rolePill,
            {backgroundColor: theme.custom.primaryContainer},
          ]}>
          <AppText variant="label" color={theme.custom.primary}>
            {(user?.role ?? 'parent').toUpperCase()}
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.menu,
          {backgroundColor: theme.custom.card, borderColor: theme.custom.border},
        ]}>
        {MENU.map((item, index) => (
          <React.Fragment key={item.id}>
            <Pressable
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.route)}>
              <View style={styles.menuLeft}>
                <Icon name={item.icon} size={22} color={theme.custom.primary} />
                <AppText variant="body">{item.label}</AppText>
              </View>
              <Icon name="chevron-right" size={22} color={theme.custom.muted} />
            </Pressable>
            {index < MENU.length - 1 ? <Divider /> : null}
          </React.Fragment>
        ))}
      </View>

      <AppButton
        label="Sign out"
        mode="outlined"
        textColor={theme.custom.error}
        style={styles.logout}
        loading={logout.isPending}
        onPress={onLogout}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: layout.screenPadding,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
    gap: spacing.xs,
  },
  name: {
    marginTop: spacing.md,
  },
  rolePill: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  menu: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  logout: {
    marginTop: spacing.xxxl,
  },
});

import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {RadioButton} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {AppText} from '@atoms';
import {ScreenTemplate} from '@templates';
import {useAppTheme} from '@hooks';
import {useAppDispatch, useAppSelector} from '@store';
import {setThemeMode} from '@store/slices/themeSlice';
import {ThemeMode} from '@models';
import {radius, spacing} from '@theme';
import {APP_NAME} from '@constants';

const MODES: {value: ThemeMode; label: string; description: string}[] = [
  {value: 'system', label: 'System', description: 'Match device appearance'},
  {value: 'light', label: 'Light', description: 'Bright nest theme'},
  {value: 'dark', label: 'Dark', description: 'Easy on evening eyes'},
];

export const SettingsScreen: React.FC = () => {
  const {theme} = useAppTheme();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const mode = useAppSelector(state => state.theme.mode);

  return (
    <ScreenTemplate title="Settings" onBack={() => navigation.goBack()}>
      <AppText variant="headline" style={styles.section}>
        Appearance
      </AppText>
      <View
        style={[
          styles.card,
          {backgroundColor: theme.custom.card, borderColor: theme.custom.border},
        ]}>
        <RadioButton.Group
          value={mode}
          onValueChange={value => dispatch(setThemeMode(value as ThemeMode))}>
          {MODES.map(item => (
            <Pressable
              key={item.value}
              style={styles.row}
              onPress={() => dispatch(setThemeMode(item.value))}>
              <View style={styles.rowText}>
                <AppText variant="title">{item.label}</AppText>
                <AppText variant="bodySmall" color={theme.custom.muted}>
                  {item.description}
                </AppText>
              </View>
              <RadioButton value={item.value} />
            </Pressable>
          ))}
        </RadioButton.Group>
      </View>

      <AppText variant="headline" style={styles.section}>
        About
      </AppText>
      <AppText color={theme.custom.muted}>
        {APP_NAME} v1.0.0 — production-ready React Native starter for trusted
        childcare booking.
      </AppText>
    </ScreenTemplate>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: spacing.xxl,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
});

import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppText} from '@atoms';
import {useAppTheme} from '@hooks';
import {radius} from '@theme';

interface FilterIconButtonProps {
  count?: number;
  onPress: () => void;
  size?: number;
}

/** Shared filter trigger used on Search + Search Results. */
export const FilterIconButton: React.FC<FilterIconButtonProps> = ({
  count = 0,
  onPress,
  size = 52,
}) => {
  const {theme} = useAppTheme();
  const active = count > 0;

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.btn,
        {
          width: size,
          height: size,
          backgroundColor: theme.custom.surfaceVariant,
          borderColor: active ? theme.custom.primary : theme.custom.border,
        },
      ]}>
      <Icon
        name="tune-variant"
        size={Math.round(size * 0.42)}
        color={active ? theme.custom.primary : theme.custom.onSurface}
      />
      {active ? (
        <View style={[styles.badge, {backgroundColor: theme.custom.primary}]}>
          <AppText variant="caption" color={theme.custom.onPrimary} weight="700">
            {count}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
});

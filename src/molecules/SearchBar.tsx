import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Searchbar} from 'react-native-paper';
import {useAppTheme} from '@hooks';
import {radius, spacing} from '@theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search nannies, skills, city…',
}) => {
  const {theme} = useAppTheme();

  return (
    <View style={styles.wrap}>
      <Searchbar
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        style={[
          styles.bar,
          {
            backgroundColor: theme.custom.surfaceVariant,
          },
        ]}
        inputStyle={styles.input}
        iconColor={theme.custom.muted}
        placeholderTextColor={theme.custom.muted}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.md,
  },
  bar: {
    elevation: 0,
    borderRadius: radius.lg,
  },
  input: {
    fontSize: 15,
    minHeight: 0,
  },
});

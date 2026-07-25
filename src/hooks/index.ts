import {useColorScheme} from 'react-native';
import {useMemo} from 'react';
import {useAppSelector} from '@store';
import {createAppTheme} from '@theme';

export const useAppTheme = () => {
  const systemScheme = useColorScheme();
  const mode = useAppSelector(state => state.theme.mode);

  const isDark = useMemo(() => {
    if (mode === 'system') {
      return systemScheme === 'dark';
    }
    return mode === 'dark';
  }, [mode, systemScheme]);

  const theme = useMemo(() => createAppTheme(isDark), [isDark]);

  return {theme, isDark, mode};
};

export const useAuth = () => useAppSelector(state => state.auth);

export const useFavorites = () => {
  const ids = useAppSelector(state => state.favorites.ids);
  return {
    ids,
    isFavorite: (id: string) => ids.includes(id),
  };
};

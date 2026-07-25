import React, {PropsWithChildren, useEffect, useState} from 'react';
import {StatusBar, StyleSheet} from 'react-native';
import {Provider as ReduxProvider} from 'react-redux';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {PaperProvider} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store, useAppDispatch} from '@store';
import {hydrateAuth, logout} from '@store/slices/authSlice';
import {hydrateTheme} from '@store/slices/themeSlice';
import {hydrateFavorites} from '@store/slices/favoritesSlice';
import {useAppTheme} from '@hooks';
import {RootNavigator} from '@navigation';
import {isRetryableError, setAuthFailureHandler} from '@services/api';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (!isRetryableError(error)) {
          return false;
        }
        return failureCount < 2;
      },
      retryDelay: attempt => Math.min(1000 * 2 ** attempt, 8000),
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0,
    },
  },
});

setAuthFailureHandler(() => {
  store.dispatch(logout());
  queryClient.clear();
});

const Bootstrap: React.FC<PropsWithChildren> = ({children}) => {
  const dispatch = useAppDispatch();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    dispatch(hydrateAuth());
    dispatch(hydrateTheme());
    dispatch(hydrateFavorites());
    setReady(true);
  }, [dispatch]);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
};

const ThemedApp: React.FC = () => {
  const {theme, isDark} = useAppTheme();

  return (
    <PaperProvider theme={theme}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.custom.background}
      />
      <RootNavigator />
    </PaperProvider>
  );
};

export const AppProviders: React.FC = () => (
  <GestureHandlerRootView style={styles.root}>
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <Bootstrap>
            <ThemedApp />
          </Bootstrap>
        </QueryClientProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  root: {flex: 1},
});

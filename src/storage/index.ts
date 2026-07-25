import {AuthTokens, ThemeMode, User} from '../types';
import {STORAGE_KEYS} from '../constants';
import {storage} from './mmkv';

export {storage};

export const StorageService = {
  setString(key: string, value: string) {
    storage.set(key, value);
  },

  getString(key: string): string | undefined {
    return storage.getString(key);
  },

  setBoolean(key: string, value: boolean) {
    storage.set(key, value);
  },

  getBoolean(key: string): boolean | undefined {
    return storage.getBoolean(key);
  },

  setObject<T>(key: string, value: T) {
    storage.set(key, JSON.stringify(value));
  },

  getObject<T>(key: string): T | null {
    const raw = storage.getString(key);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  delete(key: string) {
    storage.delete(key);
  },

  clearAll() {
    storage.clearAll();
  },

  setTokens(tokens: AuthTokens) {
    storage.set(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
    storage.set(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  },

  getAccessToken(): string | undefined {
    return storage.getString(STORAGE_KEYS.ACCESS_TOKEN);
  },

  getRefreshToken(): string | undefined {
    return storage.getString(STORAGE_KEYS.REFRESH_TOKEN);
  },

  clearTokens() {
    storage.delete(STORAGE_KEYS.ACCESS_TOKEN);
    storage.delete(STORAGE_KEYS.REFRESH_TOKEN);
  },

  setUser(user: User) {
    this.setObject(STORAGE_KEYS.USER, user);
  },

  getUser(): User | null {
    return this.getObject<User>(STORAGE_KEYS.USER);
  },

  clearUser() {
    storage.delete(STORAGE_KEYS.USER);
  },

  setThemeMode(mode: ThemeMode) {
    storage.set(STORAGE_KEYS.THEME_MODE, mode);
  },

  getThemeMode(): ThemeMode {
    return (storage.getString(STORAGE_KEYS.THEME_MODE) as ThemeMode) ?? 'system';
  },

  setOnboardingComplete(value: boolean) {
    storage.set(STORAGE_KEYS.ONBOARDING_COMPLETE, value);
  },

  isOnboardingComplete(): boolean {
    return storage.getBoolean(STORAGE_KEYS.ONBOARDING_COMPLETE) ?? false;
  },

  getFavorites(): string[] {
    return this.getObject<string[]>(STORAGE_KEYS.FAVORITES) ?? [];
  },

  setFavorites(ids: string[]) {
    this.setObject(STORAGE_KEYS.FAVORITES, ids);
  },
};

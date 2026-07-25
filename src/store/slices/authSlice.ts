import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AuthTokens, User} from '../../types';
import {StorageService} from '../../storage';

interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  onboardingComplete: boolean;
}

const initialState: AuthState = {
  user: null,
  tokens: null,
  isAuthenticated: false,
  isHydrated: false,
  onboardingComplete: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuth(state) {
      const user = StorageService.getUser();
      const accessToken = StorageService.getAccessToken();
      const refreshToken = StorageService.getRefreshToken();
      state.onboardingComplete = StorageService.isOnboardingComplete();
      if (user && accessToken && refreshToken) {
        state.user = user;
        state.tokens = {accessToken, refreshToken};
        state.isAuthenticated = true;
      }
      state.isHydrated = true;
    },
    setCredentials(
      state,
      action: PayloadAction<{user: User; tokens: AuthTokens}>,
    ) {
      state.user = action.payload.user;
      state.tokens = action.payload.tokens;
      state.isAuthenticated = true;
      StorageService.setUser(action.payload.user);
      StorageService.setTokens(action.payload.tokens);
    },
    setTokens(state, action: PayloadAction<AuthTokens>) {
      state.tokens = action.payload;
      StorageService.setTokens(action.payload);
    },
    updateUser(state, action: PayloadAction<Partial<User>>) {
      if (!state.user) {
        return;
      }
      state.user = {...state.user, ...action.payload};
      StorageService.setUser(state.user);
    },
    completeOnboarding(state) {
      state.onboardingComplete = true;
      StorageService.setOnboardingComplete(true);
    },
    logout(state) {
      state.user = null;
      state.tokens = null;
      state.isAuthenticated = false;
      StorageService.clearTokens();
      StorageService.clearUser();
    },
  },
});

export const {
  hydrateAuth,
  setCredentials,
  setTokens,
  updateUser,
  completeOnboarding,
  logout,
} = authSlice.actions;

export default authSlice.reducer;

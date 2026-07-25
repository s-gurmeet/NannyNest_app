import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ThemeMode} from '../../types';
import {StorageService} from '../../storage';

interface ThemeState {
  mode: ThemeMode;
}

const initialState: ThemeState = {
  mode: 'system',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    hydrateTheme(state) {
      state.mode = StorageService.getThemeMode();
    },
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
      StorageService.setThemeMode(action.payload);
    },
  },
});

export const {hydrateTheme, setThemeMode} = themeSlice.actions;
export default themeSlice.reducer;

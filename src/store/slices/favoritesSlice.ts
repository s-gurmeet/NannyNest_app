import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {StorageService} from '../../storage';

interface FavoritesState {
  ids: string[];
}

const initialState: FavoritesState = {
  ids: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    hydrateFavorites(state) {
      state.ids = StorageService.getFavorites();
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter(item => item !== id);
      } else {
        state.ids.push(id);
      }
      StorageService.setFavorites(state.ids);
    },
  },
});

export const {hydrateFavorites, toggleFavorite} = favoritesSlice.actions;
export default favoritesSlice.reducer;

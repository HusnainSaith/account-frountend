import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Item, ItemState } from '../../types/item.types';

const initialState: ItemState = {
  items: [],
  currentItem: null,
  categories: [],
  loading: false,
  error: null,
};

const itemSlice = createSlice({
  name: 'item',
  initialState,
  reducers: {
    setCurrentItem: (state, action: PayloadAction<Item | null>) => {
      state.currentItem = action.payload;
    },
    setCategories: (state, action: PayloadAction<string[]>) => {
      state.categories = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setCurrentItem,
  setCategories,
  setLoading,
  setError,
  clearError,
} = itemSlice.actions;

export default itemSlice.reducer;
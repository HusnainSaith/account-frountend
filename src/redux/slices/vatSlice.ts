import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VatSetting, VatState } from '../../types/vat.types';

const initialState: VatState = {
  vatSettings: [],
  currentVatSetting: null,
  defaultVatRate: null,
  loading: false,
  error: null,
};

const vatSlice = createSlice({
  name: 'vat',
  initialState,
  reducers: {
    setCurrentVatSetting: (state, action: PayloadAction<VatSetting | null>) => {
      state.currentVatSetting = action.payload;
    },
    setDefaultVatRate: (state, action: PayloadAction<number | null>) => {
      state.defaultVatRate = action.payload;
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
  setCurrentVatSetting,
  setDefaultVatRate,
  setLoading,
  setError,
  clearError,
} = vatSlice.actions;

export default vatSlice.reducer;
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Company, CompanySettings, CompanyState } from '../../types/company.types';

const initialState: CompanyState = {
  currentCompany: null,
  settings: null,
  loading: false,
  error: null,
};

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    setCurrentCompany: (state, action: PayloadAction<Company | null>) => {
      state.currentCompany = action.payload;
    },
    setSettings: (state, action: PayloadAction<CompanySettings | null>) => {
      state.settings = action.payload;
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
  setCurrentCompany,
  setSettings,
  setLoading,
  setError,
  clearError,
} = companySlice.actions;

export default companySlice.reducer;
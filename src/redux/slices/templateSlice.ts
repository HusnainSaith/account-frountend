import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InvoiceTemplate, TemplateState } from '../../types/template.types';

const initialState: TemplateState = {
  templates: [],
  currentTemplate: null,
  defaultTemplate: null,
  loading: false,
  error: null,
};

const templateSlice = createSlice({
  name: 'template',
  initialState,
  reducers: {
    setCurrentTemplate: (state, action: PayloadAction<InvoiceTemplate | null>) => {
      state.currentTemplate = action.payload;
    },
    setDefaultTemplate: (state, action: PayloadAction<InvoiceTemplate | null>) => {
      state.defaultTemplate = action.payload;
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
  setCurrentTemplate,
  setDefaultTemplate,
  setLoading,
  setError,
  clearError,
} = templateSlice.actions;

export default templateSlice.reducer;
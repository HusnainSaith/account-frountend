import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PdfState } from '../../types/pdf.types';

const initialState: PdfState = {
  isGenerating: false,
  error: null,
  lastGeneratedUrl: null,
};

const pdfSlice = createSlice({
  name: 'pdf',
  initialState,
  reducers: {
    setGenerating: (state, action: PayloadAction<boolean>) => {
      state.isGenerating = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setLastGeneratedUrl: (state, action: PayloadAction<string | null>) => {
      state.lastGeneratedUrl = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setGenerating,
  setError,
  setLastGeneratedUrl,
  clearError,
} = pdfSlice.actions;

export default pdfSlice.reducer;
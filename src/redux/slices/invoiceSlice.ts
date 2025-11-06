import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Invoice, InvoiceState, InvoiceStats } from '../../types/invoice.types';

const initialState: InvoiceState = {
  invoices: [],
  currentInvoice: null,
  stats: null,
  nextNumber: null,
  loading: false,
  error: null,
};

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState,
  reducers: {
    setCurrentInvoice: (state, action: PayloadAction<Invoice | null>) => {
      state.currentInvoice = action.payload;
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
    setStats: (state, action: PayloadAction<InvoiceStats>) => {
      state.stats = action.payload;
    },
    setNextNumber: (state, action: PayloadAction<string>) => {
      state.nextNumber = action.payload;
    },
  },
});

export const {
  setCurrentInvoice,
  setLoading,
  setError,
  clearError,
  setStats,
  setNextNumber,
} = invoiceSlice.actions;

export default invoiceSlice.reducer;
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AccountingState, Account, JournalEntry, TrialBalance, BalanceSheet } from '../types/accounting.types';
import { accountingApi } from '../api/accounting.api';

const initialState: AccountingState = {
  accounts: [],
  journalEntries: [],
  trialBalance: [],
  balanceSheet: null,
  loading: false,
  error: null,
};

const accountingSlice = createSlice({
  name: 'accounting',
  initialState,
  reducers: {
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(accountingApi.endpoints.getAccounts.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(accountingApi.endpoints.getAccounts.matchFulfilled, (state, action) => {
        state.loading = false;
        state.accounts = action.payload;
      })
      .addMatcher(accountingApi.endpoints.getAccounts.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch accounts';
      })
      .addMatcher(accountingApi.endpoints.getJournalEntries.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(accountingApi.endpoints.getJournalEntries.matchFulfilled, (state, action) => {
        state.loading = false;
        state.journalEntries = action.payload;
      })
      .addMatcher(accountingApi.endpoints.getJournalEntries.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch journal entries';
      })
      .addMatcher(accountingApi.endpoints.getTrialBalance.matchFulfilled, (state, action) => {
        state.trialBalance = action.payload;
      })
      .addMatcher(accountingApi.endpoints.getBalanceSheet.matchFulfilled, (state, action) => {
        state.balanceSheet = action.payload;
      })
      .addMatcher(accountingApi.endpoints.createAccount.matchPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(accountingApi.endpoints.createAccount.matchFulfilled, (state) => {
        state.loading = false;
      })
      .addMatcher(accountingApi.endpoints.createAccount.matchRejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create account';
      });
  },
});

export const { setError, clearError, setLoading } = accountingSlice.actions;
export default accountingSlice.reducer;
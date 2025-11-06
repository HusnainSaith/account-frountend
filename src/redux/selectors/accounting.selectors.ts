import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectAccountingState = (state: RootState) => state.accounting;

export const selectAccounts = createSelector(
  [selectAccountingState],
  (accounting) => accounting.accounts
);

export const selectJournalEntries = createSelector(
  [selectAccountingState],
  (accounting) => accounting.journalEntries
);

export const selectTrialBalance = createSelector(
  [selectAccountingState],
  (accounting) => accounting.trialBalance
);

export const selectBalanceSheet = createSelector(
  [selectAccountingState],
  (accounting) => accounting.balanceSheet
);

export const selectAccountingLoading = createSelector(
  [selectAccountingState],
  (accounting) => accounting.loading
);

export const selectAccountingError = createSelector(
  [selectAccountingState],
  (accounting) => accounting.error
);

export const selectAccountsByType = createSelector(
  [selectAccounts, (state, accountType: string) => accountType],
  (accounts, accountType) => accounts.filter(account => account.accountType === accountType)
);

export const selectActiveAccounts = createSelector(
  [selectAccounts],
  (accounts) => accounts.filter(account => account.isActive)
);

export const selectAccountById = createSelector(
  [selectAccounts, (state, id: string) => id],
  (accounts, id) => accounts.find(account => account.id === id)
);

export const selectJournalEntriesByType = createSelector(
  [selectJournalEntries, (state, entryType: string) => entryType],
  (entries, entryType) => entries.filter(entry => entry.entryType === entryType)
);
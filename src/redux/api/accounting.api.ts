import { baseApi } from './baseApi';
import {
  Account,
  JournalEntry,
  TrialBalance,
  BalanceSheet,
  CreateAccountRequest,
  CreateJournalEntryRequest,
} from '../types/accounting.types';

export const accountingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAccounts: builder.query<Account[], void>({
      query: () => '/api/accounting/accounts',
      providesTags: ['Account'],
    }),
    createAccount: builder.mutation<Account, CreateAccountRequest>({
      query: (data) => ({
        url: '/api/accounting/accounts',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Account'],
    }),
    getJournalEntries: builder.query<JournalEntry[], void>({
      query: () => '/api/accounting/journal-entries',
      providesTags: ['JournalEntry'],
    }),
    createJournalEntry: builder.mutation<JournalEntry, CreateJournalEntryRequest>({
      query: (data) => ({
        url: '/api/accounting/journal-entries',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['JournalEntry', 'TrialBalance', 'BalanceSheet'],
    }),
    getTrialBalance: builder.query<TrialBalance[], void>({
      query: () => '/api/accounting/trial-balance',
      providesTags: ['TrialBalance'],
    }),
    getBalanceSheet: builder.query<BalanceSheet, void>({
      query: () => '/api/accounting/balance-sheet',
      providesTags: ['BalanceSheet'],
    }),
    validateAccountingEquation: builder.query<{ isValid: boolean; message: string }, void>({
      query: () => '/api/accounting/validate-equation',
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAccountsQuery,
  useCreateAccountMutation,
  useGetJournalEntriesQuery,
  useCreateJournalEntryMutation,
  useGetTrialBalanceQuery,
  useGetBalanceSheetQuery,
  useValidateAccountingEquationQuery,
} = accountingApi;
export interface Account {
  id: string;
  companyId: string;
  accountCode: string;
  accountNameEn: string;
  accountNameAr?: string;
  accountType: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  accountSubtype?: string;
  parentAccountId?: string;
  isSystemAccount: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface JournalEntry {
  id: string;
  companyId: string;
  entryNumber: string;
  entryDate: string;
  entryType: 'manual' | 'system_generated';
  sourceType?: 'invoice' | 'payment' | 'adjustment';
  sourceId?: string;
  descriptionEn: string;
  descriptionAr?: string;
  totalDebit: number;
  totalCredit: number;
  createdBy: string;
  lines: JournalEntryLine[];
  createdAt: string;
  updatedAt: string;
}

export interface JournalEntryLine {
  id: string;
  journalEntryId: string;
  accountId: string;
  debitAmount: number;
  creditAmount: number;
  descriptionEn?: string;
  descriptionAr?: string;
  account?: Account;
}

export interface TrialBalance {
  accountCode: string;
  accountName: string;
  debitBalance: number;
  creditBalance: number;
}

export interface BalanceSheet {
  assets: {
    currentAssets: Account[];
    nonCurrentAssets: Account[];
    totalAssets: number;
  };
  liabilities: {
    currentLiabilities: Account[];
    nonCurrentLiabilities: Account[];
    totalLiabilities: number;
  };
  equity: {
    equityAccounts: Account[];
    totalEquity: number;
  };
}

export interface AccountingState {
  accounts: Account[];
  journalEntries: JournalEntry[];
  trialBalance: TrialBalance[];
  balanceSheet: BalanceSheet | null;
  loading: boolean;
  error: string | null;
}

export interface CreateAccountRequest {
  accountCode: string;
  accountNameEn: string;
  accountNameAr?: string;
  accountType: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  accountSubtype?: string;
}

export interface CreateJournalEntryRequest {
  entryDate: string;
  entryType: 'manual' | 'system_generated';
  descriptionEn: string;
  descriptionAr?: string;
  lines: {
    accountId: string;
    debitAmount: number;
    creditAmount: number;
    descriptionEn?: string;
    descriptionAr?: string;
  }[];
}
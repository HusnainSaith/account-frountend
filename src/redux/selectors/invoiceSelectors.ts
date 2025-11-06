import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { InvoiceStatus } from '../../types/invoice.types';

const selectInvoiceState = (state: RootState) => state.invoice;

export const selectCurrentInvoice = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.currentInvoice
);

export const selectInvoiceLoading = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.loading
);

export const selectInvoiceError = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.error
);

export const selectInvoiceStats = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.stats
);

export const selectNextInvoiceNumber = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.nextNumber
);

export const selectInvoicesByStatus = createSelector(
  [selectInvoiceState, (state: RootState, status: InvoiceStatus) => status],
  (invoice, status) => invoice.invoices.filter(inv => inv.status === status)
);

export const selectOverdueInvoices = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.invoices.filter(inv => 
    inv.status === InvoiceStatus.OVERDUE || 
    (inv.status === InvoiceStatus.SENT && new Date(inv.dueDate) < new Date())
  )
);

export const selectTotalInvoiceAmount = createSelector(
  [selectInvoiceState],
  (invoice) => invoice.invoices.reduce((total, inv) => total + inv.totalAmount, 0)
);
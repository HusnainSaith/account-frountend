import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { PaymentMethod } from '../../types/payment.types';

const selectPaymentState = (state: RootState) => state.payment;

export const selectCurrentPayment = createSelector(
  [selectPaymentState],
  (payment) => payment.currentPayment
);

export const selectPaymentLoading = createSelector(
  [selectPaymentState],
  (payment) => payment.loading
);

export const selectPaymentError = createSelector(
  [selectPaymentState],
  (payment) => payment.error
);

export const selectPaymentsByMethod = createSelector(
  [selectPaymentState, (state: RootState, method: PaymentMethod) => method],
  (payment, method) => payment.payments.filter(p => p.paymentMethod === method)
);

export const selectPaymentsByInvoice = createSelector(
  [selectPaymentState, (state: RootState, invoiceId: string) => invoiceId],
  (payment, invoiceId) => payment.payments.filter(p => p.invoiceId === invoiceId)
);

export const selectTotalPayments = createSelector(
  [selectPaymentState],
  (payment) => payment.payments.reduce((total, p) => total + p.amount, 0)
);

export const selectPaymentsByDateRange = createSelector(
  [selectPaymentState, (state: RootState, startDate: string, endDate: string) => ({ startDate, endDate })],
  (payment, { startDate, endDate }) => 
    payment.payments.filter(p => 
      p.paymentDate >= startDate && p.paymentDate <= endDate
    )
);

export const selectRecentPayments = createSelector(
  [selectPaymentState],
  (payment) => payment.payments
    .sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime())
    .slice(0, 10)
);
import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectCompanyState = (state: RootState) => state.company;

export const selectCurrentCompany = createSelector(
  [selectCompanyState],
  (company) => company.currentCompany
);

export const selectCompanySettings = createSelector(
  [selectCompanyState],
  (company) => company.settings
);

export const selectCompanyLoading = createSelector(
  [selectCompanyState],
  (company) => company.loading
);

export const selectCompanyError = createSelector(
  [selectCompanyState],
  (company) => company.error
);

export const selectCompanyName = createSelector(
  [selectCurrentCompany],
  (company) => company?.name || company?.nameEn || 'Company'
);

export const selectCompanyLogo = createSelector(
  [selectCurrentCompany],
  (company) => company?.logoUrl
);

export const selectInvoiceSettings = createSelector(
  [selectCompanySettings],
  (settings) => settings ? {
    prefix: settings.invoicePrefix,
    nextNumber: settings.nextInvoiceNumber,
    dueDays: settings.invoiceDueDays,
    paymentTerms: settings.defaultPaymentTerms,
  } : null
);

export const selectModuleSettings = createSelector(
  [selectCompanySettings],
  (settings) => settings ? {
    whatsapp: settings.enableWhatsappInvoicing,
    payroll: settings.enablePayrollModule,
    corporateTax: settings.enableCorporateTax,
  } : null
);
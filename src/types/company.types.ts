export interface UpdateCompanyRequest {
  name?: string;
  nameEn?: string;
  nameAr?: string;
  taxRegistrationNumber?: string;
  address?: string;
  addressEn?: string;
  addressAr?: string;
  phone?: string;
  email?: string;
  website?: string;
}

export interface UpdateSettingsRequest {
  invoicePrefix?: string;
  nextInvoiceNumber?: number;
  invoiceDueDays?: number;
  invoiceFooter?: string;
  invoiceFooterAr?: string;
  emailSignature?: string;
  emailSignatureAr?: string;
  defaultPaymentTerms?: number;
  enableWhatsappInvoicing?: boolean;
  enablePayrollModule?: boolean;
  enableCorporateTax?: boolean;
}

export interface Company {
  id: string;
  name: string;
  nameEn?: string;
  nameAr?: string;
  taxRegistrationNumber?: string;
  address?: string;
  addressEn?: string;
  addressAr?: string;
  phone?: string;
  email?: string;
  website?: string;
  logoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompanySettings {
  id: string;
  companyId: string;
  invoicePrefix: string;
  nextInvoiceNumber: number;
  invoiceDueDays: number;
  invoiceFooter?: string;
  invoiceFooterAr?: string;
  emailSignature?: string;
  emailSignatureAr?: string;
  defaultPaymentTerms: number;
  enableWhatsappInvoicing: boolean;
  enablePayrollModule: boolean;
  enableCorporateTax: boolean;
  updatedAt: string;
}

export interface CompanyState {
  currentCompany: Company | null;
  settings: CompanySettings | null;
  loading: boolean;
  error: string | null;
}
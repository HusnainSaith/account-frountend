export enum InvoiceStatus {
  DRAFT = 'draft',
  SENT = 'sent',
  PAID = 'paid',
  OVERDUE = 'overdue',
  CANCELLED = 'cancelled'
}

export interface InvoiceLine {
  itemId?: string;
  description?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  quantity: number;
  unitPrice: number;
  discountAmount?: number;
  taxRatePercent: number;
}

export interface CreateInvoiceRequest {
  customerId: string;
  invoiceType?: string;
  issueDate: string;
  dueDate: string;
  supplyDate?: string;
  currency: string;
  exchangeRate?: number;
  discountTotal?: number;
  notes?: string;
  notesEn?: string;
  notesAr?: string;
  paymentMethodNote?: string;
  lines: InvoiceLine[];
}

export interface UpdateInvoiceRequest {
  customerId?: string;
  invoiceDate?: string;
  dueDate?: string;
  discountAmount?: number;
  paymentMethod?: string;
  notesEn?: string;
  notesAr?: string;
  notes?: string;
  discountTotal?: number;
  status?: InvoiceStatus;
}

export interface Invoice {
  id: string;
  customerId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  currency: string;
  totalAmount: number;
  lines: InvoiceLine[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceStats {
  draft: number;
  sent: number;
  paid: number;
  overdue: number;
  cancelled: number;
}

export interface InvoiceState {
  invoices: Invoice[];
  currentInvoice: Invoice | null;
  stats: InvoiceStats | null;
  nextNumber: string | null;
  loading: boolean;
  error: string | null;
}
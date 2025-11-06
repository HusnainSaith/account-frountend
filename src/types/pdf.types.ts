export enum PdfType {
  INVOICE = 'invoice',
  RECEIPT = 'receipt',
  STATEMENT = 'statement'
}

export enum Language {
  EN = 'en',
  AR = 'ar'
}

export interface GeneratePdfRequest {
  pdfType: PdfType;
  entityId: string;
  templateId?: string;
  language?: string;
}

export interface PdfState {
  isGenerating: boolean;
  error: string | null;
  lastGeneratedUrl: string | null;
}
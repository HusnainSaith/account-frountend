export enum Language {
  EN = 'en',
  AR = 'ar'
}

export enum Country {
  UAE = 'UAE',
  KSA = 'KSA',
  QATAR = 'QATAR',
  KUWAIT = 'KUWAIT',
  BAHRAIN = 'BAHRAIN',
  OMAN = 'OMAN'
}

export enum TemplateType {
  STANDARD = 'standard',
  MINIMAL = 'minimal',
  DETAILED = 'detailed',
  CUSTOM = 'custom'
}

export interface CreateTemplateRequest {
  name: string;
  nameAr?: string;
  type: TemplateType;
  language: Language;
  country?: Country;
  isDefault?: boolean;
  layout: Record<string, any>;
  styles?: Record<string, any>;
  description?: string;
  descriptionAr?: string;
}

export interface InvoiceTemplate {
  id: string;
  name: string;
  nameAr?: string;
  type: TemplateType;
  language: Language;
  country?: Country;
  isDefault: boolean;
  layout: Record<string, any>;
  styles?: Record<string, any>;
  description?: string;
  descriptionAr?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateState {
  templates: InvoiceTemplate[];
  currentTemplate: InvoiceTemplate | null;
  defaultTemplate: InvoiceTemplate | null;
  loading: boolean;
  error: string | null;
}
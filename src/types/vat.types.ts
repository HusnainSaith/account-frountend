export enum Country {
  UAE = 'UAE',
  KSA = 'KSA',
  QATAR = 'QATAR',
  KUWAIT = 'KUWAIT',
  BAHRAIN = 'BAHRAIN',
  OMAN = 'OMAN'
}

export interface CreateVatSettingRequest {
  country: Country;
  vatRate: number;
  isDefault?: boolean;
  description?: string;
  descriptionAr?: string;
}

export interface UpdateVatSettingRequest {
  country?: Country;
  vatRate?: number;
  isDefault?: boolean;
  description?: string;
  descriptionAr?: string;
}

export interface VatSetting {
  id: string;
  country: Country;
  vatRate: number;
  isDefault: boolean;
  description?: string;
  descriptionAr?: string;
  createdAt: string;
  updatedAt: string;
}

export interface VatState {
  vatSettings: VatSetting[];
  currentVatSetting: VatSetting | null;
  defaultVatRate: number | null;
  loading: boolean;
  error: string | null;
}
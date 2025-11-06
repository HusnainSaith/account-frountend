export enum CustomerType {
  INDIVIDUAL = 'individual',
  BUSINESS = 'business'
}

export enum Country {
  UAE = 'UAE',
  KSA = 'KSA',
  QATAR = 'QATAR',
  KUWAIT = 'KUWAIT',
  BAHRAIN = 'BAHRAIN',
  OMAN = 'OMAN'
}

export interface CreateCustomerRequest {
  nameEn: string;
  nameAr?: string;
  customerType: CustomerType;
  taxRegistrationNumber?: string;
  email?: string;
  phone?: string;
  addressEn?: string;
  addressAr?: string;
  city?: string;
  country?: Country;
  isActive?: boolean;
}

export interface UpdateCustomerRequest {
  nameEn?: string;
  nameAr?: string;
  customerType?: CustomerType;
  taxRegistrationNumber?: string;
  email?: string;
  phone?: string;
  addressEn?: string;
  addressAr?: string;
  city?: string;
  country?: Country;
  isActive?: boolean;
}

export interface Customer {
  id: string;
  nameEn: string;
  nameAr?: string;
  customerType: CustomerType;
  taxRegistrationNumber?: string;
  email?: string;
  phone?: string;
  addressEn?: string;
  addressAr?: string;
  city?: string;
  country?: Country;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerState {
  customers: Customer[];
  currentCustomer: Customer | null;
  loading: boolean;
  error: string | null;
}
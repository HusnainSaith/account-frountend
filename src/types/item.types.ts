export enum ItemType {
  PRODUCT = 'product',
  SERVICE = 'service'
}

export interface CreateItemRequest {
  nameEn: string;
  nameAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  itemType: ItemType;
  unitPrice: number;
  costPrice?: number;
  taxRate?: number;
  isTaxable?: boolean;
  category?: string;
  sku?: string;
  currentStock?: number;
  isActive?: boolean;
}

export interface UpdateItemRequest {
  nameEn?: string;
  nameAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  itemType?: ItemType;
  unitPrice?: number;
  costPrice?: number;
  taxRate?: number;
  isTaxable?: boolean;
  category?: string;
  sku?: string;
  currentStock?: number;
  isActive?: boolean;
}

export interface Item {
  id: string;
  nameEn: string;
  nameAr?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  itemType: ItemType;
  unitPrice: number;
  costPrice?: number;
  taxRate?: number;
  isTaxable: boolean;
  category?: string;
  sku?: string;
  currentStock?: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ItemState {
  items: Item[];
  currentItem: Item | null;
  categories: string[];
  loading: boolean;
  error: string | null;
}
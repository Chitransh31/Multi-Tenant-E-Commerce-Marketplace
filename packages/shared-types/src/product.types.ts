export enum ProductStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export interface IProduct {
  id: string;
  tenantId: string;
  vendorId: string;
  name: string;
  slug: string;
  description?: string;
  basePrice: number;
  compareAtPrice?: number;
  status: ProductStatus;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProductVariant {
  id: string;
  productId: string;
  sku: string;
  name: string;
  price: number;
  attributes: Record<string, string>;
  sortOrder: number;
}

export interface IInventory {
  id: string;
  variantId: string;
  quantity: number;
  reserved: number;
  lowStockAt: number;
}

export interface ICategory {
  id: string;
  tenantId: string;
  name: string;
  slug: string;
  parentId?: string;
  sortOrder: number;
  imageUrl?: string;
}

export interface IProductImage {
  id: string;
  productId: string;
  url: string;
  altText?: string;
  sortOrder: number;
}

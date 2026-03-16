export enum UserRole {
  PLATFORM_ADMIN = 'PLATFORM_ADMIN',
  VENDOR_ADMIN = 'VENDOR_ADMIN',
  CUSTOMER = 'CUSTOMER',
}

export interface IUser {
  id: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  emailVerified: boolean;
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAddress {
  id: string;
  userId: string;
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export enum VendorStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  SUSPENDED = 'SUSPENDED',
  REJECTED = 'REJECTED',
}

export interface IVendorProfile {
  id: string;
  tenantId: string;
  userId: string;
  businessName: string;
  description?: string;
  slug: string;
  logoUrl?: string;
  stripeAccountId?: string;
  stripeOnboarded: boolean;
  commissionRate: number;
  status: VendorStatus;
  createdAt: Date;
  updatedAt: Date;
}

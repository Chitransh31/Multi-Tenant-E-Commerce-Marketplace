export enum PaymentStatus {
  PENDING = 'PENDING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
  PARTIALLY_REFUNDED = 'PARTIALLY_REFUNDED',
}

export enum TransferStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REVERSED = 'REVERSED',
}

export enum PayoutStatus {
  PENDING = 'PENDING',
  IN_TRANSIT = 'IN_TRANSIT',
  PAID = 'PAID',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

export interface IPayment {
  id: string;
  orderId: string;
  stripePaymentIntentId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  metadata: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITransfer {
  id: string;
  paymentId: string;
  vendorId: string;
  stripeTransferId?: string;
  amount: number;
  platformFee: number;
  currency: string;
  status: TransferStatus;
  createdAt: Date;
}

export interface IPayout {
  id: string;
  vendorId: string;
  stripePayoutId?: string;
  amount: number;
  currency: string;
  status: PayoutStatus;
  arrivedAt?: Date;
  createdAt: Date;
}

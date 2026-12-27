export enum PaymentGateway {
  Razorpay = "RAZORPAY",
  Stripe = "STRIPE",
  Paypal = "PAYPAL",
}

export type PaymentRequest = {
  subscriptionId: string;
  paymentGateway: PaymentGateway;
};

export enum PaymentStatus {
  Initiated = "INITIATED",
  Success = "SUCCESS",
  Failed = "FAILED",
  Refunded = "REFUNDED",
}

export type PaymentResponse = {
  id: string;
  subscriptionId: string;
  amount: number;
  gatewayFee?: number | null;
  gatewayTax?: number | null;
  netAmount?: number | null;
  currency: string;
  gatewayTransactionId: string;
  gatewayOrderId: string;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  failureReason: string;
  paidAt: string;
  createdAt: string;
};

export type PaymentCheckoutResponse = {
  paymentId: string;
  gatewayOrderId: string;
  gatewayKeyId: string;
  amount: number;
  currency: string;
};

export type PaymentVerificationRequest = {
  paymentId: string;
  gatewayOrderId: string;
  gatewayTransactionId: string;
  signature: string;
};

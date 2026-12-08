import { BillingCycle } from "../../plan/types/plan.types";

export type SubscriptionRequest = {
  pricingId: string;
  autoRenew: boolean;
};

export enum SubscriptionStatus {
  Pending = "PENDING",
  Active = "ACTIVE",
  Expired = "EXPIRED",
  Cancelled = "CANCELLED",
  Failed = "FAILED",
}

export type SubscriptionResponse = {
  id: string;
  planId: string;
  planName: string;
  planCode: string;
  amountPaid: number;
  currency: string;
  validityDays: number;
  billingCycle: BillingCycle;
  status: SubscriptionStatus;
  autoRenew: boolean;
  startDate: string;
  endDate: string;
  createdAt: string;
};

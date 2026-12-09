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

export const SubscriptionStatusStyles: Record<SubscriptionStatus, string> = {
  [SubscriptionStatus.Pending]: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  [SubscriptionStatus.Active]: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  [SubscriptionStatus.Expired]: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  [SubscriptionStatus.Cancelled]: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  [SubscriptionStatus.Failed]: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};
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

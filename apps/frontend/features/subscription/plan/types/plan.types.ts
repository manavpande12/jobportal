import { RoleType } from "@/common/types/role.types";

export enum PlanStatus {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
  Archived = "ARCHIVED",
}

export enum BillingCycle {
  OneTime = "ONE_TIME",
  Monthly = "MONTHLY",
  Quarterly = "QUARTERLY",
  Yearly = "YEARLY",
}

export type FeatureRequest = {
  featureName: string;
  featureKey?: string | null;
  featureValue?: string | null;
  displayOrder: number;
};

export type PricingRequest = {
  price: number;
  currency?: string;
  billingCycle: BillingCycle;
};

export type PlanRequest = {
  name: string;
  code: string;
  description: string;
  highlighted: boolean;
  badge: string;
  cta: string;
  role: RoleType;
  features: FeatureRequest[];
  pricingOptions: PricingRequest[];
};

export type FeatureResponse = {
  id: string;
  featureName: string;
  featureKey?: string | null;
  featureValue?: string | null;
  displayOrder: number;
};

export type PricingResponse = {
  id: string;
  price: number;
  currency: string;
  validityDays: number;
  billingCycle: BillingCycle;
};

export type PlanResponse = {
  id: string;
  name: string;
  code: string;
  description: string;
  highlighted: boolean;
  badge: string;
  cta: string;
  role: RoleType;
  status: PlanStatus;
  features: FeatureResponse[];
  pricingOptions: PricingResponse[];
  createdAt: string;
  updatedAt: string;
};

export type PlanStatusRequest = {
  status: PlanStatus;
};

export const getBillingCycleKey = (value: BillingCycle) => Object.keys(BillingCycle).find((key) => BillingCycle[key as keyof typeof BillingCycle] === value);

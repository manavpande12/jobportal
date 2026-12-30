export type RevenueRange = "today" | "7d" | "month" | "year";
export type RevenueCurrency = "INR" | "USD";

export type RevenuePeriodSummary = {
  gross: number;
  fee: number;
  tax: number;
  net: number;
  count: number;
};

export type RevenueTrendPoint = {
  label: string;
  gross: number;
  net: number;
  count: number;
};

export type RevenueOverviewResponse = {
  range: RevenueRange;
  year: number;
  currency: RevenueCurrency;
  usdToInrRate: number;
  today: RevenuePeriodSummary;
  last7Days: RevenuePeriodSummary;
  thisMonth: RevenuePeriodSummary;
  thisYear: RevenuePeriodSummary;
  trend: RevenueTrendPoint[];
};

export type TopPayerResponse = {
  userId: string;
  fullName: string;
  email: string;
  profilePictureUrl?: string | null;
  totalPaid: number;
  totalFee: number;
  totalTax: number;
  netAmount: number;
  paymentCount: number;
  lastPaidAt: string | null;
};

import { SubscriptionStatus } from "../../user-subscription/types/user-subscription.types";

export type HistoryFilterValue = "ALL" | SubscriptionStatus;

export const HISTORY_FILTER_TABS: Array<{ value: HistoryFilterValue; label: string }> = [
  { value: "ALL", label: "All" },
  { value: SubscriptionStatus.Pending, label: "Pending" },
  { value: SubscriptionStatus.Expired, label: "Expired" },
  { value: SubscriptionStatus.Cancelled, label: "Cancelled" },
  { value: SubscriptionStatus.Failed, label: "Failed" },
];

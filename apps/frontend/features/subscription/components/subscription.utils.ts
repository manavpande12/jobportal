import { format } from "date-fns";

export const formatSubscriptionDate = (date: string | null | undefined, fallback = "—") => {
  if (!date) return fallback;
  return format(new Date(date), "dd MMM yyyy");
};

export const formatUsdPrice = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);

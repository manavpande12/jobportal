import { format } from "date-fns";

export const formatSubscriptionDate = (date: string | null | undefined, fallback = "—") => {
  if (!date) return fallback;
  return format(new Date(date), "dd MMM yyyy");
};

export const formatPrice = (amount: number, currency: string = "INR") => {
  const code = currency?.toUpperCase() === "USD" ? "USD" : "INR";
  const locale = code === "INR" ? "en-IN" : "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatUsdPrice = (amount: number) => formatPrice(amount, "USD");

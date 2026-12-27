"use client";

import { Calendar, CalendarDays, CalendarRange, IndianRupee, DollarSign } from "lucide-react";
import StatCard, { StatCardSkeleton } from "@/common/components/stat-card";
import { formatPrice } from "@/features/subscription/components/subscription.utils";
import { RevenueCurrency, RevenueOverviewResponse, RevenuePeriodSummary } from "../types/revenue.types";

type Props = {
  overview?: RevenueOverviewResponse;
  currency: RevenueCurrency;
  isLoading: boolean;
};

const formatHint = (summary: RevenuePeriodSummary, currency: RevenueCurrency) =>
  `${summary.count} paid · Net ${formatPrice(summary.net, currency)}`;

export function RevenueStats({ overview, currency, isLoading }: Props) {
  const MoneyIcon = currency === "INR" ? IndianRupee : DollarSign;
  if (isLoading || !overview) {
    return (
      <div className="grid shrink-0 grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} className="h-24" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid shrink-0 grid-cols-2 gap-3 lg:grid-cols-4">
      <StatCard
        label="Today"
        value={formatPrice(overview.today.gross, currency)}
        hint={formatHint(overview.today, currency)}
        Icon={MoneyIcon}
        iconClass="highlight-success"
        className="h-auto gap-2 p-3.5"
      />
      <StatCard
        label="Last 7 Days"
        value={formatPrice(overview.last7Days.gross, currency)}
        hint={formatHint(overview.last7Days, currency)}
        Icon={CalendarDays}
        iconClass="highlight-brand"
        className="h-auto gap-2 p-3.5"
      />
      <StatCard
        label="This Month"
        value={formatPrice(overview.thisMonth.gross, currency)}
        hint={formatHint(overview.thisMonth, currency)}
        Icon={Calendar}
        iconClass="highlight-warning"
        className="h-auto gap-2 p-3.5"
      />
      <StatCard
        label="This Year"
        value={formatPrice(overview.thisYear.gross, currency)}
        hint={formatHint(overview.thisYear, currency)}
        Icon={CalendarRange}
        iconClass="highlight-neutral"
        className="h-auto gap-2 p-3.5"
      />
    </div>
  );
}

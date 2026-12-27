"use client";

import { Calendar, CalendarDays, CalendarRange, DollarSign } from "lucide-react";
import StatCard, { StatCardSkeleton } from "@/common/components/stat-card";
import { formatUsdPrice } from "@/features/subscription/components/subscription.utils";
import { RevenueOverviewResponse, RevenuePeriodSummary } from "../types/revenue.types";

type Props = {
  overview?: RevenueOverviewResponse;
  isLoading: boolean;
};

const formatHint = (summary: RevenuePeriodSummary) =>
  `${summary.count} paid · Net ${formatUsdPrice(summary.net)}`;

export function RevenueStats({ overview, isLoading }: Props) {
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
        value={formatUsdPrice(overview.today.gross)}
        hint={formatHint(overview.today)}
        Icon={DollarSign}
        iconClass="highlight-success"
        className="h-auto gap-2 p-3.5"
      />
      <StatCard
        label="Last 7 Days"
        value={formatUsdPrice(overview.last7Days.gross)}
        hint={formatHint(overview.last7Days)}
        Icon={CalendarDays}
        iconClass="highlight-brand"
        className="h-auto gap-2 p-3.5"
      />
      <StatCard
        label="This Month"
        value={formatUsdPrice(overview.thisMonth.gross)}
        hint={formatHint(overview.thisMonth)}
        Icon={Calendar}
        iconClass="highlight-warning"
        className="h-auto gap-2 p-3.5"
      />
      <StatCard
        label="This Year"
        value={formatUsdPrice(overview.thisYear.gross)}
        hint={formatHint(overview.thisYear)}
        Icon={CalendarRange}
        iconClass="highlight-neutral"
        className="h-auto gap-2 p-3.5"
      />
    </div>
  );
}

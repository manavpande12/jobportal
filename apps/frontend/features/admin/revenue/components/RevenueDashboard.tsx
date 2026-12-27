"use client";

import { useState } from "react";
import clsx from "clsx";
import { LineChart, Table2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/common/components/ui/select";
import { useGetRevenueOverview, useGetTopPayers } from "../hooks/useRevenue";
import { RevenueCurrency, RevenueRange } from "../types/revenue.types";
import { RevenueStats } from "./RevenueStats";
import { RevenueTrendChart } from "./RevenueTrendChart";
import { TopPayersList } from "./TopPayersList";

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 5 }, (_, i) => CURRENT_YEAR - i);

type ViewTab = "chart" | "table";

export default function RevenueDashboard() {
  const [view, setView] = useState<ViewTab>("chart");
  const [range, setRange] = useState<RevenueRange>("month");
  const [year, setYear] = useState<number>(CURRENT_YEAR);
  const [currency, setCurrency] = useState<RevenueCurrency>("INR");
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const { data: overview, isLoading: overviewLoading } = useGetRevenueOverview(range, year, currency);
  const { data: topPayers, isLoading: payersLoading } = useGetTopPayers(page, size, currency);

  const handleCurrencyChange = (next: RevenueCurrency) => {
    setCurrency(next);
    setPage(0);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <RevenueStats overview={overview} currency={currency} isLoading={overviewLoading} />

      {/* View Switch Tabs + Currency & Year Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-muted/60 p-1 gap-1">
          <button
            type="button"
            onClick={() => setView("chart")}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              view === "chart"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <LineChart className="size-3.5" />
            Chart
          </button>
          <button
            type="button"
            onClick={() => setView("table")}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              view === "table"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Table2 className="size-3.5" />
            Table
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {overview?.usdToInrRate ? (
            <span className="rounded-full bg-muted/60 px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
              Combined · 1 USD ≈ ₹{Number(overview.usdToInrRate).toFixed(2)}
            </span>
          ) : null}

          <Select value={currency} onValueChange={(value) => handleCurrencyChange(value as RevenueCurrency)}>
            <SelectTrigger className="h-9 w-28 rounded-full bg-background text-xs font-medium">
              <SelectValue placeholder="Currency" />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="INR" className="text-xs">
                INR (₹)
              </SelectItem>
              <SelectItem value="USD" className="text-xs">
                USD ($)
              </SelectItem>
            </SelectContent>
          </Select>

          <Select value={String(year)} onValueChange={(value) => setYear(Number(value))}>
            <SelectTrigger className="h-9 w-24 rounded-full bg-background text-xs font-medium">
              <SelectValue placeholder="Year" />
            </SelectTrigger>
            <SelectContent align="end">
              {YEAR_OPTIONS.map((y) => (
                <SelectItem key={y} value={String(y)} className="text-xs">
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Full-width View */}
      {view === "chart" ? (
        <RevenueTrendChart
          range={range}
          currency={currency}
          onRangeChange={setRange}
          points={overview?.trend ?? []}
          isLoading={overviewLoading}
        />
      ) : (
        <TopPayersList
          data={topPayers}
          currency={currency}
          isLoading={payersLoading}
          page={page}
          size={size}
          onPageChange={setPage}
          onSizeChange={setSize}
        />
      )}
    </div>
  );
}

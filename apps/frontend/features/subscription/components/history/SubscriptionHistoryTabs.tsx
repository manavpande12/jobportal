"use client";

import clsx from "clsx";
import { HISTORY_FILTER_TABS, HistoryFilterValue } from "./history.constants";

type Props = {
  active: HistoryFilterValue;
  onChange: (value: HistoryFilterValue) => void;
  counts: Record<HistoryFilterValue, number>;
};

export function SubscriptionHistoryTabs({ active, onChange, counts }: Props) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
      {HISTORY_FILTER_TABS.map(({ value, label }) => {
        const isActive = active === value;
        const count = counts[value] ?? 0;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            className={clsx(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <span>{label}</span>
            <span
              className={clsx(
                "rounded-full px-1.5 py-0.2 text-[10px]",
                isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-background/70 text-foreground/80"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

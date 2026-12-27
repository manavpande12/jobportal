"use client";

import { useState } from "react";
import clsx from "clsx";
import { Card } from "@/common/components/ui/card";
import { Skeleton } from "@/common/components/ui/skeleton";
import { formatPrice } from "@/features/subscription/components/subscription.utils";
import { RevenueCurrency, RevenueRange, RevenueTrendPoint } from "../types/revenue.types";

const RANGE_OPTIONS: Array<{ value: RevenueRange; label: string }> = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 Days" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

type Props = {
  range: RevenueRange;
  currency: RevenueCurrency;
  onRangeChange: (range: RevenueRange) => void;
  points: RevenueTrendPoint[];
  isLoading: boolean;
};

export function RevenueTrendChart({ range, currency, onRangeChange, points, isLoading }: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const symbol = currency === "INR" ? "₹" : "$";

  const width = 1000;
  const height = 320;
  const padX = 52;
  const padY = 24;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const maxGross = Math.max(...points.map((p) => p.gross), 10);
  const stepX = points.length > 1 ? innerW / (points.length - 1) : 0;

  const coords = points.map((point, i) => ({
    x: padX + (points.length > 1 ? i * stepX : innerW / 2),
    y: padY + innerH - (point.gross / maxGross) * innerH,
    point,
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`
      : "";

  const active = hoveredIndex != null ? coords[hoveredIndex] : null;
  const labelInterval = points.length > 12 ? Math.ceil(points.length / 10) : 1;

  const activeLeftPct = active ? (active.x / width) * 100 : 0;
  const activeTopPct = active ? (active.y / height) * 100 : 0;
  const alignRight = activeLeftPct > 70;
  const alignLeft = activeLeftPct < 20;

  return (
    <Card className="flex flex-1 flex-col gap-4 rounded-2xl bg-background! p-5">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">Revenue Trend</h2>
          <p className="text-xs text-muted-foreground">
            Combined revenue converted to {currency} over the selected period
          </p>
        </div>

        <div className="inline-flex gap-0.5 rounded-full bg-muted/60 p-1">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setHoveredIndex(null);
                onRangeChange(opt.value);
              }}
              className={clsx(
                "cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                range === opt.value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <Skeleton className="min-h-60 w-full flex-1 rounded-xl" />
      ) : (
        <div
          className="relative flex min-h-60 w-full flex-1 flex-col"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Floating Tooltip (zero layout shift) */}
          {active && (
            <div
              style={{
                left: `${activeLeftPct}%`,
                top: `${Math.max(activeTopPct - 4, 4)}%`,
              }}
              className={clsx(
                "pointer-events-none absolute z-20 min-w-36 rounded-xl border bg-popover px-3 py-2 text-xs shadow-lg transition-[left,top] duration-75",
                alignRight
                  ? "-translate-x-full -translate-y-full"
                  : alignLeft
                    ? "translate-x-0 -translate-y-full"
                    : "-translate-x-1/2 -translate-y-full"
              )}
            >
              <p className="font-semibold text-foreground">{active.point.label}</p>
              <div className="mt-1 space-y-0.5 text-[11px]">
                <p className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Gross</span>
                  <span className="font-semibold text-foreground">{formatPrice(active.point.gross, currency)}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Net</span>
                  <span className="font-medium text-primary">{formatPrice(active.point.net, currency)}</span>
                </p>
                <p className="flex justify-between gap-3">
                  <span className="text-muted-foreground">Payments</span>
                  <span className="font-medium text-foreground">{active.point.count}</span>
                </p>
              </div>
            </div>
          )}

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="min-h-56 w-full flex-1"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="revenueArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 0.5, 1].map((ratio) => {
              const y = padY + innerH * (1 - ratio);
              return (
                <g key={ratio}>
                  <line
                    x1={padX}
                    x2={width - padX}
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    className="text-border"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={padX - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-muted-foreground text-[11px]"
                  >
                    {symbol}
                    {Math.round(maxGross * ratio)}
                  </text>
                </g>
              );
            })}

            {/* Active vertical guide */}
            {active && (
              <line
                x1={active.x}
                x2={active.x}
                y1={padY}
                y2={height - padY}
                stroke="var(--primary)"
                strokeOpacity="0.4"
                strokeDasharray="4 4"
                strokeWidth="1.5"
              />
            )}

            {areaPath && <path d={areaPath} fill="url(#revenueArea)" />}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="var(--primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {coords.map((c, i) => {
              const bandWidth = points.length > 1 ? stepX : innerW;
              return (
                <g key={c.point.label} onMouseEnter={() => setHoveredIndex(i)}>
                  <rect
                    x={c.x - bandWidth / 2}
                    y={padY}
                    width={Math.max(bandWidth, 16)}
                    height={innerH}
                    fill="transparent"
                    className="cursor-pointer"
                  />
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={hoveredIndex === i ? 6 : 3.5}
                    fill="var(--primary)"
                    stroke={hoveredIndex === i ? "var(--background)" : "none"}
                    strokeWidth={hoveredIndex === i ? 2 : 0}
                    className="transition-all"
                  />
                  {i % labelInterval === 0 && (
                    <text
                      x={c.x}
                      y={height - 4}
                      textAnchor="middle"
                      className="fill-muted-foreground text-[11px]"
                    >
                      {c.point.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </Card>
  );
}

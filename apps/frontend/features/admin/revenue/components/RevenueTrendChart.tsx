"use client";

import { useState } from "react";
import clsx from "clsx";
import { Card } from "@/common/components/ui/card";
import { Skeleton } from "@/common/components/ui/skeleton";
import { formatUsdPrice } from "@/features/subscription/components/subscription.utils";
import { RevenueRange, RevenueTrendPoint } from "../types/revenue.types";

const RANGE_OPTIONS: Array<{ value: RevenueRange; label: string }> = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 Days" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

type Props = {
  range: RevenueRange;
  onRangeChange: (range: RevenueRange) => void;
  points: RevenueTrendPoint[];
  isLoading: boolean;
};

export function RevenueTrendChart({ range, onRangeChange, points, isLoading }: Props) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const width = 1000;
  const height = 320;
  const padX = 44;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const maxGross = Math.max(...points.map((p) => p.gross), 10);
  const stepX = points.length > 1 ? innerW / (points.length - 1) : 0;

  const coords = points.map((point, i) => ({
    x: padX + i * stepX,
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

  return (
    <Card className="flex flex-1 flex-col rounded-2xl bg-background! p-5 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div>
          <h2 className="text-sm font-semibold">Revenue Trend</h2>
          <p className="text-xs text-muted-foreground">Gross USD collected over the selected period</p>
        </div>

        <div className="inline-flex rounded-full bg-muted/60 p-1 gap-0.5">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onRangeChange(opt.value)}
              className={clsx(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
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
        <div className="relative flex flex-1 flex-col w-full min-h-60">
          {active && (
            <div className="mb-2 flex flex-wrap items-center gap-3 rounded-lg bg-muted/60 px-3 py-1.5 text-xs w-fit">
              <span className="font-semibold">{active.point.label}</span>
              <span>Gross: {formatUsdPrice(active.point.gross)}</span>
              <span>Net: {formatUsdPrice(active.point.net)}</span>
              <span className="text-muted-foreground">{active.point.count} payments</span>
            </div>
          )}

          <svg viewBox={`0 0 ${width} ${height}`} className="w-full flex-1 min-h-56 overflow-visible" preserveAspectRatio="xMidYMid meet">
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
                    x={padX - 6}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-muted-foreground text-[10px]"
                  >
                    ${Math.round(maxGross * ratio)}
                  </text>
                </g>
              );
            })}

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

            {coords.map((c, i) => (
              <g key={c.point.label} onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)}>
                <circle cx={c.x} cy={c.y} r="10" fill="transparent" className="cursor-pointer" />
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={hoveredIndex === i ? 5 : 3}
                  fill="var(--primary)"
                  className="transition-all"
                />
                {i % labelInterval === 0 && (
                  <text
                    x={c.x}
                    y={height - 2}
                    textAnchor="middle"
                    className="fill-muted-foreground text-[10px]"
                  >
                    {c.point.label}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>
      )}
    </Card>
  );
}

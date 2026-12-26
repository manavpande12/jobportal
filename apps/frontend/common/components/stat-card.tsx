"use client";

import { CSSProperties } from "react";
import { LucideIcon } from "lucide-react";
import { Skeleton } from "@/common/components/ui/skeleton";
import { cn } from "@/common/lib/utils";

export type StatCardProps = {
  label: string;
  value: number | string;
  hint?: string;
  Icon: LucideIcon;
  iconClass?: string;
  iconStyle?: CSSProperties;
  onClick?: () => void;
  className?: string;
};

export function StatCardSkeleton({ className }: { className?: string }) {
  return <Skeleton className={cn("h-28 rounded-xl bg-background", className)} />;
}

export default function StatCard({
  label,
  value,
  hint,
  Icon,
  iconClass = "highlight-brand",
  iconStyle,
  onClick,
  className,
}: StatCardProps) {
  const sharedClass = cn(
    "flex h-full w-full flex-col justify-between gap-3 rounded-xl border bg-background p-5 text-left shadow-sm transition-all duration-200",
    onClick && "cursor-pointer hover:border-primary/40 hover:shadow-md",
    className
  );

  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <div
          style={iconStyle}
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg",
            !iconStyle && iconClass
          )}
        >
          <Icon className="size-4" />
        </div>
      </div>
      <div className="space-y-0.5">
        <p className="text-3xl font-bold leading-none text-foreground">{value}</p>
        {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
      </div>
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={sharedClass}>
        {content}
      </button>
    );
  }

  return <div className={sharedClass}>{content}</div>;
}

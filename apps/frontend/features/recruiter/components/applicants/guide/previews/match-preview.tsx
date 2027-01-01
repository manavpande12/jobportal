"use client";

import { Crown, Sparkles } from "lucide-react";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import {
  APPLICATION_STATUS_CONFIG,
  ApplicationStatus,
} from "@/features/application/types/application.types";

export function MatchPreview() {
  const status = APPLICATION_STATUS_CONFIG[ApplicationStatus.SHORTLISTED];
  const StatusIcon = status.icon;

  return (
    <div className="w-full space-y-3 rounded-xl border bg-background p-3.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="outline" className={`w-fit border text-[10px] font-semibold ${status.className}`}>
          <StatusIcon className="size-3" />
          {status.label}
        </Badge>

        <Badge
          variant="outline"
          className="highlight-success w-fit gap-1 border text-[10px] font-semibold ring-2 ring-success/40 ring-offset-2 ring-offset-background"
        >
          <Sparkles className="size-3" />
          3/4 Match (75%)
        </Badge>
      </div>

      <Separator />

      <div className="flex items-center justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="highlight-featured pointer-events-none h-9 gap-1.5 border px-3 text-xs font-semibold ring-2 ring-featured/40 ring-offset-2 ring-offset-background"
        >
          <Crown className="size-3.5" />
          Featured
        </Button>

        <span className="inline-flex h-9 items-center gap-1.5 rounded-md border bg-card px-3 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-3.5" />
          75%+ Match
        </span>
      </div>
    </div>
  );
}

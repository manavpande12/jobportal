"use client";

import { ChevronDown, Info, User } from "lucide-react";
import { Badge } from "@/common/components/ui/badge";
import { Separator } from "@/common/components/ui/separator";
import { hsl } from "@/common/constants/color";
import {
  APPLICATION_STATUS_CONFIG,
  ApplicationStatus,
} from "@/features/application/types/application.types";

const FLOW_STATUSES = [
  ApplicationStatus.APPLIED,
  ApplicationStatus.UNDER_REVIEW,
  ApplicationStatus.SHORTLISTED,
  ApplicationStatus.HIRED,
  ApplicationStatus.REJECTED,
] as const;

export function StatusPreview() {
  const hired = APPLICATION_STATUS_CONFIG[ApplicationStatus.HIRED];
  const HiredIcon = hired.icon;

  return (
    <div className="w-full space-y-3 rounded-xl border bg-background p-3.5 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md border bg-card/40 px-2.5 text-xs font-medium text-muted-foreground">
          <User className="size-3.5" />
          View Profile
        </div>

        <div
          className={`flex h-9 flex-1 items-center justify-between rounded-md border px-2.5 text-xs font-semibold ring-2 ring-primary ring-offset-2 ring-offset-background ${hired.className}`}
        >
          <span className="inline-flex items-center gap-1.5">
            <HiredIcon className="size-3.5" />
            {hired.label}
          </span>
          <ChevronDown className="size-3.5" />
        </div>
      </div>

      {/* Matches ApplicantsList progress bar */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          style={{ width: "100%", backgroundColor: hsl(hired.color) }}
          className="h-full rounded-full"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-semibold">
        {FLOW_STATUSES.map((key, idx) => {
          const cfg = APPLICATION_STATUS_CONFIG[key];
          const StatusIcon = cfg.icon;
          const separator =
            idx === 0 ? null : key === ApplicationStatus.REJECTED ? "/" : "→";
          return (
            <span key={key} className="inline-flex items-center gap-1">
              {separator && <span className="text-muted-foreground">{separator}</span>}
              <Badge variant="outline" className={`border text-[10px] font-semibold ${cfg.className}`}>
                <StatusIcon className="size-3" />
                {cfg.label}
              </Badge>
            </span>
          );
        })}
      </div>

      <Separator />

      <div className="highlight-warning flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold">
        <Info className="size-3.5 shrink-0" />
        <span>Dashboard only - no email sent</span>
      </div>
    </div>
  );
}

"use client";

import { ChevronDown, Mail, User } from "lucide-react";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";

export function MailPreview() {
  return (
    <div className="w-full space-y-3 rounded-xl border bg-background p-3.5 shadow-sm">
      <div className="flex items-center gap-2 opacity-60">
        <div className="flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md border text-[11px] font-medium text-muted-foreground">
          <User className="size-3" />
          View Profile
        </div>
        <div className="flex h-8 flex-1 items-center justify-between rounded-md border px-2 text-[11px] text-muted-foreground">
          <span>Shortlisted</span>
          <ChevronDown className="size-3" />
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="highlight-brand pointer-events-none h-9 w-full gap-1.5 border text-xs font-semibold ring-2 ring-primary ring-offset-2 ring-offset-background"
      >
        <Mail className="size-3.5" />
        <span>Send Mail</span>
      </Button>

      <Separator />

      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
        <span className="rounded-md border bg-card px-2 py-0.5">Interviews</span>
        <span className="rounded-md border bg-card px-2 py-0.5">Offers</span>
        <span className="rounded-md border bg-card px-2 py-0.5">Feedback</span>
      </div>
    </div>
  );
}

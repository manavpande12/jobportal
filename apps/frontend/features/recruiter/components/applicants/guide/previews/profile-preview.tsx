"use client";

import { ChevronDown, FileText, User } from "lucide-react";
import { FeaturedBadge } from "@/common/components/featured-badge";
import InitialsAvatar from "@/common/components/initials-avatar";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";

export function ProfilePreview() {
  return (
    <div className="w-full space-y-3 rounded-xl border bg-background p-3.5 shadow-sm">
      <div className="flex min-w-0 items-center gap-3">
        <InitialsAvatar name="Aarav Rao" size="m" />
        <div className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-bold leading-tight text-foreground">Aarav Rao</p>
            <FeaturedBadge className="shrink-0" />
          </div>
          <p className="truncate text-xs text-muted-foreground">Frontend Developer</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-md border bg-card px-2 py-1 text-[10px] font-semibold text-muted-foreground">
          <FileText className="size-3 text-primary" />
          PDF
        </span>
      </div>

      <Separator />

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="pointer-events-none h-9 flex-1 gap-1.5 text-xs font-semibold ring-2 ring-primary ring-offset-2 ring-offset-background"
        >
          <User className="size-3.5 text-primary" />
          View Profile
        </Button>

        <div className="flex h-9 flex-1 items-center justify-between rounded-md border bg-card/60 px-2.5 text-xs font-medium text-muted-foreground">
          <span>Applied</span>
          <ChevronDown className="size-3.5" />
        </div>
      </div>
    </div>
  );
}

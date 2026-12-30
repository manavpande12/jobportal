"use client";

import InitialsAvatar from "@/common/components/initials-avatar";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { Separator } from "@/common/components/ui/separator";
import { CompanyRecruiterResponse } from "@/features/company/types/company";
import { Briefcase, Check, ExternalLink, Mail, Trash2 } from "lucide-react";
import Link from "next/link";

type Props = {
  recruiter: CompanyRecruiterResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isBusy: boolean;
  onApprove: (userId: string) => void;
  onRemove: (userId: string) => void;
};

export default function RecruiterDetailDialog({
  recruiter,
  open,
  onOpenChange,
  isBusy,
  onApprove,
  onRemove,
}: Props) {
  if (!recruiter) return null;
  const fullName = `${recruiter.firstName} ${recruiter.lastName}`.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-background sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Recruiter Details</DialogTitle>
          <DialogDescription>
            View team member information and manage their access to your company.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="flex items-center gap-3">
            <InitialsAvatar name={fullName || recruiter.email} src={recruiter.profilePictureUrl} size="l" />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="truncate text-lg font-bold">{fullName}</p>
              <div className="flex flex-wrap items-center gap-1.5">
                {recruiter.companyAdmin && (
                  <Badge variant="outline" className="highlight-brand border text-[10px] font-semibold">
                    Company Admin
                  </Badge>
                )}
                {recruiter.status === "ON_HOLD" && (
                  <Badge variant="outline" className="highlight-warning border text-[10px] font-semibold">
                    On Hold
                  </Badge>
                )}
                {recruiter.status === "ACTIVE" && !recruiter.companyAdmin && (
                  <Badge variant="outline" className="highlight-success border text-[10px] font-semibold">
                    Active
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Email</p>
                <p className="truncate font-semibold">{recruiter.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
              <Briefcase className="size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  Designation
                </p>
                <p className="truncate font-semibold">
                  {recruiter.designation || "Not specified"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href={`/profile/${recruiter.userId}`} target="_blank">
              <ExternalLink className="size-3.5" />
              Public Profile
            </Link>
          </Button>

          {!recruiter.companyAdmin && (
            <div className="flex items-center gap-2">
              {recruiter.status === "ON_HOLD" && (
                <Button
                  size="sm"
                  disabled={isBusy}
                  onClick={() => onApprove(recruiter.userId)}
                  className="highlight-brand"
                >
                  <Check className="mr-1 h-3.5 w-3.5" />
                  Approve
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                disabled={isBusy}
                onClick={() => {
                  onRemove(recruiter.userId);
                  onOpenChange(false);
                }}
                className="text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="mr-1 h-3.5 w-3.5" />
                Remove
              </Button>
            </div>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { Clock, ShieldAlert } from "lucide-react";
import { CompanyStatus } from "@/features/company/types/company";

type Props = {
  companyName: string;
  status: CompanyStatus;
  isOnHold: boolean;
};

export default function CompanyStatusBanner({ companyName, status, isOnHold }: Props) {
  if (isOnHold) {
    return (
      <div className="flex items-center gap-2.5 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning dark:border-warning/35 dark:bg-warning/15">
        <ShieldAlert className="size-4 shrink-0" />
        <p className="leading-snug">
          <span className="font-semibold">On Hold:</span>{" "}
          <span className="text-foreground/80">
            Waiting for {companyName}&apos;s admin to approve your access. Job posting is paused.
          </span>
        </p>
      </div>
    );
  }

  if (status === "PENDING") {
    return (
      <div className="flex items-center gap-2.5 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning dark:border-warning/35 dark:bg-warning/15">
        <Clock className="size-4 shrink-0" />
        <p className="leading-snug">
          <span className="font-semibold">Pending Verification:</span>{" "}
          <span className="text-foreground/80">
            Our team is reviewing your company. Job posting unlocks once set to Active.
          </span>
        </p>
      </div>
    );
  }

  if (status === "REJECTED" || status === "SUSPENDED") {
    return (
      <div className="flex items-center gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive dark:border-destructive/35 dark:bg-destructive/15">
        <ShieldAlert className="size-4 shrink-0" />
        <p className="leading-snug">
          <span className="font-semibold">Company {status}:</span>{" "}
          <span className="text-foreground/80">
            Job posting is disabled. Contact support for assistance.
          </span>
        </p>
      </div>
    );
  }

  return null;
}

"use client";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Skeleton } from "@/common/components/ui/skeleton";
import { showApiError } from "@/common/utils/show-api-error";
import { format } from "date-fns";
import { ArrowRight, Building2, Check, Clock, Globe, X } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useGetAllCompanies, useUpdateCompanyStatus } from "../../hooks/useAdmin";
import { CompanyStatus } from "@/features/company/types/company";

export default function PendingCompaniesWidget() {
  const { data, isLoading } = useGetAllCompanies(
    { status: "PENDING", deleted: false },
    { page: 0, size: 5, sort: "createdAt,desc" }
  );
  const { mutateAsync: updateStatus, isPending: isUpdating } = useUpdateCompanyStatus();

  const companies = data?.content ?? [];

  const handleAction = async (id: string, name: string, status: CompanyStatus) => {
    try {
      const res = await updateStatus({ id, status });
      toast.success(
        res.message ?? `${name} marked as ${status === "ACTIVE" ? "Active" : "Rejected"}.`
      );
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-background p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg highlight-warning">
            <Clock className="size-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight">Pending Verifications</h2>
            <p className="text-xs text-muted-foreground">
              Review and approve newly registered companies
            </p>
          </div>
        </div>

        <Button asChild variant="outline" size="sm" className="shrink-0 gap-1 text-xs">
          <Link href="/admin/companies">
            View All
            <ArrowRight className="size-3.5" />
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-lg" />
          ))}
        </div>
      ) : companies.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed bg-card/40 py-8 text-center">
          <Building2 className="size-7 text-muted-foreground" />
          <p className="text-sm font-semibold text-foreground">All caught up!</p>
          <p className="text-xs text-muted-foreground">No companies are waiting for verification.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {companies.map((company) => (
            <div
              key={company.id}
              className="flex flex-col gap-3 rounded-xl border bg-card/50 p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background">
                  <Building2 className="size-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-semibold">{company.name}</p>
                    <Badge variant="outline" className="highlight-warning border text-[10px] font-semibold">
                      PENDING
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span>{company.industry}</span>
                    <span>•</span>
                    <Link
                      href={company.domain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      <Globe className="size-3" />
                      <span className="truncate max-w-44">{company.domain}</span>
                    </Link>
                    <span>•</span>
                    <span>{company.createdAt ? format(new Date(company.createdAt), "dd MMM yy") : "-"}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={isUpdating}
                  onClick={() => handleAction(company.id, company.name, "ACTIVE")}
                  className="h-8 gap-1 text-xs highlight-success border"
                >
                  <Check className="size-3.5" />
                  Approve
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={isUpdating}
                  onClick={() => handleAction(company.id, company.name, "REJECTED")}
                  className="h-8 gap-1 text-xs text-destructive hover:bg-destructive/10"
                >
                  <X className="size-3.5" />
                  Reject
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

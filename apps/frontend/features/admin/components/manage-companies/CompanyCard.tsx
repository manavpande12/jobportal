"use client";

import { useState } from "react";
import { Card, CardContent } from "@/common/components/ui/card";
import { Badge } from "@/common/components/ui/badge";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/common/components/ui/select";
import { Button } from "@/common/components/ui/button";
import {
  Building2,
  CalendarCheck,
  CalendarDays,
  ExternalLink,
  Factory,
  Globe,
  RotateCcw,
  Trash2,
  Users,
} from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { CompanyInfoResponse } from "../../types/admin.types";
import { CompanyStatus } from "@/features/company/types/company";
import { useCompanyDeletionStatus, useUpdateCompanyStatus } from "../../hooks/useAdmin";
import { showApiError } from "@/common/utils/show-api-error";
import { toast } from "sonner";
import CompanyRecruitersDialog from "./CompanyRecruitersDialog";

const COMPANY_STATUSES: CompanyStatus[] = ["PENDING", "ACTIVE", "REJECTED", "SUSPENDED"];

const statusBadgeClass: Record<CompanyStatus, string> = {
  ACTIVE: "highlight-success border",
  PENDING: "highlight-warning border",
  REJECTED: "highlight-destructive border",
  SUSPENDED: "highlight-neutral border",
};

type Props = {
  data: CompanyInfoResponse[];
  loading: boolean;
};

export default function CompanyCard({ data, loading }: Props) {
  const { mutateAsync: updateStatus, isPending: isUpdatingStatus } = useUpdateCompanyStatus();
  const { mutateAsync: updateDeletion, isPending: isDeleting } = useCompanyDeletionStatus();

  const [selectedCompany, setSelectedCompany] = useState<{ id: string; name: string } | null>(null);
  const [recruitersOpen, setRecruitersOpen] = useState(false);

  const handleStatusChange = async (id: string, status: CompanyStatus) => {
    try {
      const res = await updateStatus({ id, status });
      toast.success(res.message ?? `Company status updated to ${status}.`);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const handleToggleDelete = async (id: string, name: string, deleted: boolean) => {
    try {
      const res = await updateDeletion({ id, data: { deleted } });
      toast.success(
        res.message ?? (deleted ? `${name} marked as deleted.` : `${name} restored successfully.`)
      );
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-72 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border bg-background p-10 text-center">
        <Building2 className="size-8 text-muted-foreground" />
        <p className="text-sm font-medium text-foreground">No companies found.</p>
        <p className="text-xs text-muted-foreground">Try adjusting your search or status filter.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((company) => (
          <Card
            key={company.id}
            className={`relative flex h-full flex-col overflow-hidden border bg-background p-0 shadow-sm transition-all duration-300 hover:shadow-lg ${
              company.deleted ? "border-destructive/30 opacity-80" : ""
            }`}
          >
            <CardContent className="relative z-10 flex h-full w-full flex-col gap-3 p-4">
              {/* Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border bg-card">
                    <Building2 className="size-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-bold">{company.name}</h2>
                    <p className="truncate text-xs text-muted-foreground">{company.headline}</p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-row flex-wrap items-center justify-end gap-1">
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-semibold ${statusBadgeClass[company.status]}`}
                  >
                    {company.status}
                  </Badge>
                  {company.deleted && (
                    <Badge
                      variant="outline"
                      className="highlight-destructive border text-[10px] font-semibold"
                    >
                      DELETED
                    </Badge>
                  )}
                </div>
              </div>

              <Separator />

              {/* Domain */}
              <div className="flex w-full items-center gap-2">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card">
                  <Globe className="size-4 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Website</p>
                  <Link
                    href={company.domain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate text-xs font-semibold text-primary underline"
                  >
                    {company.domain}
                  </Link>
                </div>
              </div>

              {/* Meta Grid */}
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card">
                    <Factory className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Industry</p>
                    <p className="truncate text-xs font-semibold">{company.industry}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card">
                    <Users className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Size</p>
                    <p className="truncate text-xs font-semibold">{company.companySize}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card">
                    <CalendarCheck className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Founded</p>
                    <p className="truncate text-xs font-semibold">{company.foundedYear}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-card">
                    <CalendarDays className="size-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Created</p>
                    <p className="truncate text-xs font-semibold">
                      {company.createdAt ? format(new Date(company.createdAt), "dd MMM yy") : "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* View Team & Public Company Page Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSelectedCompany({ id: company.id, name: company.name });
                    setRecruitersOpen(true);
                  }}
                  className="h-9 w-full justify-between px-2.5 text-xs font-semibold highlight-brand"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-3.5" />
                    Team
                  </span>
                  <span className="rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] font-bold">
                    {company.recruiterCount ?? 0}
                  </span>
                </Button>

                {company.slug && (
                  <Button
                    asChild
                    type="button"
                    variant="outline"
                    className="h-9 w-full gap-1.5 px-2.5 text-xs font-semibold"
                  >
                    <Link
                      href={`/companies/${company.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="size-3.5" />
                      View Page
                    </Link>
                  </Button>
                )}
              </div>

              <Separator className="mt-auto" />

              {/* Actions */}
              <div className="flex items-center gap-2">
                <Select
                  value={company.status}
                  disabled={isUpdatingStatus || isDeleting}
                  onValueChange={(value) => handleStatusChange(company.id, value as CompanyStatus)}
                >
                  <SelectTrigger className="h-9 flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {COMPANY_STATUSES.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {company.deleted ? (
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={isUpdatingStatus || isDeleting}
                    onClick={() => handleToggleDelete(company.id, company.name, false)}
                    aria-label={`Restore ${company.name}`}
                    title={`Restore ${company.name}`}
                    className="size-9 shrink-0 highlight-success border"
                  >
                    <RotateCcw className="size-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={isUpdatingStatus || isDeleting}
                    onClick={() => handleToggleDelete(company.id, company.name, true)}
                    aria-label={`Delete ${company.name}`}
                    className="size-9 shrink-0 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <CompanyRecruitersDialog
        companyId={selectedCompany?.id ?? null}
        companyName={selectedCompany?.name ?? "Company"}
        open={recruitersOpen}
        onOpenChange={setRecruitersOpen}
      />
    </>
  );
}

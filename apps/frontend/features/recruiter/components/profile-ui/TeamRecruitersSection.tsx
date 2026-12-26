"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Input } from "@/common/components/ui/input";
import {
  useApproveCompanyRecruiter,
  useGetCompanyRecruiters,
  useRemoveCompanyRecruiter,
} from "@/features/company/hooks/useCompany";
import { CompanyRecruiterResponse } from "@/features/company/types/company";
import { showApiError } from "@/common/utils/show-api-error";
import { Check, Search, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import RecruiterDetailDialog from "./RecruiterDetailDialog";

type Props = {
  enabled: boolean;
};

export default function TeamRecruitersSection({ enabled }: Props) {
  const { data: recruiters } = useGetCompanyRecruiters(enabled);
  const { mutateAsync: approveRecruiter, isPending: isApproving } = useApproveCompanyRecruiter();
  const { mutateAsync: removeRecruiter, isPending: isRemoving } = useRemoveCompanyRecruiter();

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CompanyRecruiterResponse | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredRecruiters = useMemo(() => {
    if (!recruiters) return [];
    const q = search.trim().toLowerCase();
    if (!q) return recruiters;
    return recruiters.filter((member) => {
      const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
      return fullName.includes(q) || member.email.toLowerCase().includes(q);
    });
  }, [recruiters, search]);

  const handleApprove = async (userId: string) => {
    try {
      const res = await approveRecruiter(userId);
      toast.success(res.message ?? "Recruiter approved successfully.");
      setSelected((prev) => (prev?.userId === userId ? { ...prev, status: "ACTIVE" } : prev));
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const handleRemove = async (userId: string) => {
    try {
      const res = await removeRecruiter(userId);
      toast.success(res.message ?? "Recruiter removed from company.");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  if (!enabled || !recruiters || recruiters.length === 0) {
    return null;
  }

  return (
    <div className="w-full rounded-xl border p-4 space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">Team Recruiters ({recruiters.length})</h2>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search recruiter name..."
            className="h-9 pl-9 text-xs"
          />
        </div>
      </div>

      {filteredRecruiters.length === 0 ? (
        <p className="py-4 text-center text-xs text-muted-foreground">
          No recruiters match &ldquo;{search}&rdquo;.
        </p>
      ) : (
        <div className="space-y-2">
          {filteredRecruiters.map((member) => (
            <div
              key={member.userId}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-lg border p-3"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(member);
                      setDialogOpen(true);
                    }}
                    className="truncate text-left text-sm font-semibold text-primary hover:underline cursor-pointer"
                  >
                    {member.firstName} {member.lastName}
                  </button>
                  {member.companyAdmin && (
                    <Badge variant="outline" className="highlight-brand border text-[10px] font-semibold">
                      Admin
                    </Badge>
                  )}
                  {member.status === "ON_HOLD" && (
                    <Badge variant="outline" className="highlight-warning border text-[10px] font-semibold">
                      On Hold
                    </Badge>
                  )}
                  {member.status === "ACTIVE" && !member.companyAdmin && (
                    <Badge variant="outline" className="highlight-success border text-[10px] font-semibold">
                      Active
                    </Badge>
                  )}
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {member.email}
                  {member.designation ? ` • ${member.designation}` : ""}
                </p>
              </div>

              {!member.companyAdmin && (
                <div className="flex items-center gap-2 shrink-0">
                  {member.status === "ON_HOLD" && (
                    <Button
                      size="sm"
                      disabled={isApproving || isRemoving}
                      onClick={() => handleApprove(member.userId)}
                      className="h-8 text-xs highlight-brand"
                    >
                      <Check className="mr-1 h-3.5 w-3.5" />
                      Approve
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={isApproving || isRemoving}
                    onClick={() => handleRemove(member.userId)}
                    className="h-8 text-xs text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="mr-1 h-3.5 w-3.5" />
                    Remove
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <RecruiterDetailDialog
        recruiter={selected}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        isBusy={isApproving || isRemoving}
        onApprove={handleApprove}
        onRemove={handleRemove}
      />
    </div>
  );
}

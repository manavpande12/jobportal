"use client";

import ButtonSpinner from "@/common/components/loading/ButtonSpinner";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Popover, PopoverAnchor, PopoverContent } from "@/common/components/ui/popover";
import { showApiError } from "@/common/utils/show-api-error";
import { useJoinCompany, useSearchCompanies } from "@/features/company/hooks/useCompany";
import { CompanyResponse } from "@/features/company/types/company";
import { UserPlus } from "lucide-react";
import { ReactNode } from "react";
import { toast } from "sonner";
import { companyStatusBadgeClass } from "../profile-ui/company-status";

type Props = {
  query: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled?: boolean;
  onJoined: () => void;
  children: ReactNode;
};

export default function CompanySearchPopover({
  query,
  open,
  onOpenChange,
  disabled = false,
  onJoined,
  children,
}: Props) {
  const trimmed = query.trim();
  const { data: searchResults, isFetching: isSearching } = useSearchCompanies(query);
  const { mutateAsync: joinMutateAsync, isPending: joinIsPending } = useJoinCompany();

  const busy = disabled || joinIsPending;
  const shouldOpen = open && trimmed.length >= 2;

  const handleJoinCompany = async (company: CompanyResponse) => {
    try {
      const res = await joinMutateAsync(company.id);
      toast.success(
        res.message ?? "Join request submitted. Your company admin will connect with you shortly."
      );
      onOpenChange(false);
      onJoined();
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <Popover open={shouldOpen} onOpenChange={onOpenChange}>
      <PopoverAnchor asChild>{children}</PopoverAnchor>
      <PopoverContent
        align="start"
        sideOffset={6}
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-(--radix-popover-trigger-width) p-2 bg-popover text-popover-foreground border border-border shadow-lg"
      >
        {isSearching ? (
          <div className="flex items-center justify-center gap-2 py-3 text-xs text-muted-foreground">
            <ButtonSpinner />
            <span>Searching existing companies...</span>
          </div>
        ) : searchResults && searchResults.length > 0 ? (
          <div className="space-y-1.5 max-h-56 overflow-y-auto">
            <p className="px-1 text-[11px] font-medium text-muted-foreground">
              Existing companies found — click Join to request access:
            </p>
            {searchResults.map((company) => (
              <div
                key={company.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-2.5 transition-colors hover:bg-accent"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-foreground">{company.name}</p>
                    <Badge
                      variant="outline"
                      className={`shrink-0 text-[10px] font-semibold ${companyStatusBadgeClass[company.status]}`}
                    >
                      {company.status}
                    </Badge>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">
                    {company.industry} • {company.domain}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={busy}
                  onClick={() => handleJoinCompany(company)}
                  className="shrink-0 highlight-brand"
                >
                  {joinIsPending ? (
                    <ButtonSpinner />
                  ) : (
                    <>
                      <UserPlus className="mr-1.5 h-3.5 w-3.5" />
                      Join
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-2.5 px-2 text-center text-xs text-muted-foreground">
            No existing company matches &ldquo;{trimmed}&rdquo;. Continue filling the form to create it.
          </p>
        )}
      </PopoverContent>
    </Popover>
  );
}

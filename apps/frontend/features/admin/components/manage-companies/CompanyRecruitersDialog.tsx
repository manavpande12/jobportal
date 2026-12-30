"use client";

import InitialsAvatar from "@/common/components/initials-avatar";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { Skeleton } from "@/common/components/ui/skeleton";
import { showApiError } from "@/common/utils/show-api-error";
import { ExternalLink, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useGetAdminCompanyRecruiters, useMakeCompanyAdmin } from "../../hooks/useAdmin";

type Props = {
  companyId: string | null;
  companyName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function CompanyRecruitersDialog({
  companyId,
  companyName,
  open,
  onOpenChange,
}: Props) {
  const { data: recruiters, isLoading } = useGetAdminCompanyRecruiters(companyId, open);
  const { mutateAsync: makeAdmin, isPending: isAssigning } = useMakeCompanyAdmin();

  const handleMakeAdmin = async (recruiterUserId: string, fullName: string) => {
    if (!companyId) return;
    try {
      const res = await makeAdmin({ companyId, recruiterUserId });
      toast.success(res.message ?? `${fullName} is now the admin of ${companyName}.`);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[80vh] overflow-y-auto bg-background sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="size-5 text-primary" />
            {companyName} Recruiters
          </DialogTitle>
          <DialogDescription>
            View everyone currently linked to {companyName} or assign a company admin.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-2 py-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : !recruiters || recruiters.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No active recruiters linked to this company.
          </div>
        ) : (
          <div className="space-y-2 py-1">
            {recruiters.map((member) => {
              const fullName = `${member.firstName} ${member.lastName}`.trim();
              return (
                <div
                  key={member.userId}
                  className="flex items-center justify-between gap-3 rounded-lg border bg-card/50 p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <InitialsAvatar name={fullName || member.email} src={member.profilePictureUrl} size="s" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-semibold">{fullName}</p>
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
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {(!member.companyAdmin || member.status === "ON_HOLD") && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={isAssigning}
                        onClick={() => handleMakeAdmin(member.userId, fullName)}
                        className="h-8 gap-1 text-xs highlight-brand border"
                      >
                        <ShieldCheck className="size-3.5" />
                        {member.companyAdmin ? "Approve Admin" : "Make Admin"}
                      </Button>
                    )}

                    <Button asChild size="icon" variant="outline" className="size-8 shrink-0">
                      <Link
                        href={`/profile/${member.userId}`}
                        target="_blank"
                        aria-label={`View ${fullName} profile`}
                      >
                        <ExternalLink className="size-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

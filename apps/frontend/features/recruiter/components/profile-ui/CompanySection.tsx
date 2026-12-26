"use client";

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
import { Skeleton } from "@/common/components/ui/skeleton";
import InfoItem from "@/common/components/info-item";
import {
  useDeleteCompany,
  useGetCompany,
  useGetCompanyRecruiters,
  useLeaveCompany,
} from "@/features/company/hooks/useCompany";
import { showApiError } from "@/common/utils/show-api-error";
import { format } from "date-fns";
import {
  Building,
  Calendar,
  CalendarCheck,
  Clock,
  ExternalLink,
  Factory,
  Globe,
  Landmark,
  LogOut,
  Pen,
  Trash2,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import CreateEditCompany from "../profile-edit/CreateEditCompany";
import { companyStatusBadgeClass } from "./company-status";
import CompanyStatusBanner from "./CompanyStatusBanner";
import TeamRecruitersSection from "./TeamRecruitersSection";

export default function CompanySection() {
  const { data, isLoading, isError, error } = useGetCompany();
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  const isCompanyAdmin = Boolean(data?.companyAdmin);
  const { data: recruiters } = useGetCompanyRecruiters(isCompanyAdmin);
  const { mutateAsync: deleteCompanyMutate, isPending: isDeleting } = useDeleteCompany();
  const { mutateAsync: leaveCompanyMutate, isPending: isLeaving } = useLeaveCompany();
  const onHoldCount = recruiters?.filter((r) => r.status === "ON_HOLD").length ?? 0;

  const handleDeleteCompany = async () => {
    try {
      const res = await deleteCompanyMutate();
      toast.success(res.message ?? "Company deleted successfully.");
      setDeleteOpen(false);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const handleLeaveCompany = async () => {
    try {
      const res = await leaveCompanyMutate();
      toast.success(res.message ?? "You have left the company.");
      setLeaveOpen(false);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  if (isLoading) {
    return <Skeleton className="h-64 w-full rounded-xl bg-background" />;
  }

  if (isError) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border bg-background p-5">
        <span className="highlight-destructive text-sm">
          {error instanceof Error ? error.message : "Something went wrong."}
        </span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col gap-4 rounded-xl border bg-background p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl highlight-brand">
              <Building className="size-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">Company Profile</h1>
              <p className="text-xs text-muted-foreground">
                Join an existing company or register a new one to start hiring.
              </p>
            </div>
          </div>

          <Button
            onClick={() => setCreateOpen(true)}
            className="gradient-background h-10 px-5 text-sm font-semibold text-white"
          >
            <Building className="mr-2 size-4" />
            Join or Create Company
          </Button>
          <CreateEditCompany isCreate={true} open={createOpen} setOpen={setCreateOpen} />
        </div>
      </div>
    );
  }

  const isOnHold = data.recruiterStatus === "ON_HOLD";

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-background p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Header: Identity + Status + Circular Action Buttons */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border bg-card shadow-xs">
            <Landmark className="size-7 text-primary" />
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-xl font-bold leading-tight">{data.name}</h1>
              <Badge
                variant="outline"
                className={`px-2 py-0.5 text-[10px] font-semibold ${companyStatusBadgeClass[data.status]}`}
              >
                {data.status}
              </Badge>
            </div>
            <p className="line-clamp-1 text-xs text-muted-foreground sm:text-sm">
              {data.headline}
            </p>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={data.domain}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <Globe className="size-3 shrink-0" />
              <span className="truncate max-w-xs">{data.domain}</span>
              <ExternalLink className="size-3 shrink-0 opacity-70" />
            </Link>
          </div>
        </div>

        {isCompanyAdmin ? (
          <div className="flex shrink-0 items-center gap-2">
            <div className="relative">
              <Button
                size="icon"
                onClick={() => setTeamOpen(true)}
                aria-label="Manage team recruiters"
                className="highlight-brand size-10 rounded-full shadow-sm transition-transform hover:scale-105"
              >
                <Users className="size-4" />
              </Button>
              {onHoldCount > 0 && (
                <span className="pointer-events-none absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-warning px-1 text-[10px] font-bold text-warning-foreground shadow">
                  {onHoldCount}
                </span>
              )}
            </div>

            <Button
              size="icon"
              onClick={() => setEditOpen(true)}
              aria-label="Edit company"
              className="highlight-brand size-10 rounded-full shadow-sm transition-transform hover:scale-105"
            >
              <Pen className="size-4" />
            </Button>

            <Button
              size="icon"
              onClick={() => setDeleteOpen(true)}
              aria-label="Delete company"
              className="highlight-destructive size-10 rounded-full shadow-sm transition-transform hover:scale-105"
            >
              <Trash2 className="size-4" />
            </Button>

            <CreateEditCompany isCreate={false} open={editOpen} setOpen={setEditOpen} data={data} />

            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
              <DialogContent className="bg-background sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Delete Company</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to delete <span className="font-semibold text-foreground">{data.name}</span>?
                    All team recruiters will be unlinked from this company.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isDeleting}
                    onClick={() => setDeleteOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={isDeleting}
                    onClick={handleDeleteCompany}
                  >
                    {isDeleting ? "Deleting..." : "Delete Company"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog open={teamOpen} onOpenChange={setTeamOpen}>
              <DialogContent className="max-h-[80vh] overflow-y-auto bg-background sm:max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Team Recruiters</DialogTitle>
                  <DialogDescription>
                    Search, view details, approve, or remove recruiters in {data.name}.
                  </DialogDescription>
                </DialogHeader>
                <TeamRecruitersSection enabled={isCompanyAdmin && teamOpen} />
              </DialogContent>
            </Dialog>
          </div>
        ) : (
          <div className="flex shrink-0 items-center gap-2">
            <Button
              size="icon"
              onClick={() => setLeaveOpen(true)}
              aria-label="Leave company"
              title="Leave company"
              className="highlight-destructive size-10 rounded-full shadow-sm transition-transform hover:scale-105"
            >
              <LogOut className="size-4" />
            </Button>

            <Dialog open={leaveOpen} onOpenChange={setLeaveOpen}>
              <DialogContent className="bg-background sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Leave Company</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to leave{" "}
                    <span className="font-semibold text-foreground">{data.name}</span>? You will
                    need to rejoin or create a company to post jobs again.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isLeaving}
                    onClick={() => setLeaveOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={isLeaving}
                    onClick={handleLeaveCompany}
                  >
                    {isLeaving ? "Leaving..." : "Leave Company"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>

      {/* Compact Single-Line Status Banner */}
      <CompanyStatusBanner companyName={data.name} status={data.status} isOnHold={isOnHold} />

      <Separator />

      {/* Crisp Responsive Metadata Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <InfoItem Icon={Factory} title="Industry" value={data.industry} rounded="square" />
        <InfoItem Icon={Users} title="Size" value={data.companySize} rounded="square" />
        <InfoItem Icon={CalendarCheck} title="Founded" value={data.foundedYear} rounded="square" />
        <InfoItem
          Icon={Calendar}
          title="Created"
          value={format(new Date(data.createdAt), "dd MMM yy")}
          rounded="square"
        />
        <InfoItem
          Icon={Clock}
          title="Updated"
          value={format(new Date(data.updatedAt), "dd MMM yy")}
          rounded="square"
        />
      </div>
    </div>
  );
}

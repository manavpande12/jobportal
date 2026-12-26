import { Calendar, Clock, ExternalLink, Mail, Pen, ShieldCheck, User2Icon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import InfoItem from "@/common/components/info-item";
import { format } from "date-fns";
import { RecruiterProfileResponse } from "../../types/recruiter.types";

const ProfileSidebar = ({
  data,
  onEdit,
}: {
  data: RecruiterProfileResponse;
  onEdit: () => void;
}) => {
  const roleLabel = data.companyAdmin
    ? "Company Admin"
    : data.status === "ON_HOLD"
      ? "On Hold"
      : data.status === "ACTIVE"
        ? "Active Recruiter"
        : "Recruiter";

  const roleBadgeClass = data.companyAdmin
    ? "highlight-brand border"
    : data.status === "ON_HOLD"
      ? "highlight-warning border"
      : data.status === "ACTIVE"
        ? "highlight-success border"
        : "highlight-neutral border";

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Subtle Top Glossy Accent Banner */}
      <div className="relative h-24 w-full bg-linear-to-br from-primary/20 via-primary/10 to-secondary/10">
        <div className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-primary/20 blur-2xl" />
      </div>

      {/* Avatar + Identity */}
      <div className="relative -mt-12 flex flex-col items-center px-5 text-center">
        <div className="flex size-24 items-center justify-center rounded-full border-4 border-background bg-card shadow-md ring-1 ring-border/50">
          <div className="flex size-full items-center justify-center rounded-full highlight-brand">
            <User2Icon className="size-11 fill-primary stroke-none" />
          </div>
        </div>

        <h1 className="mt-3 text-xl font-bold leading-tight text-foreground">
          {data.firstName ?? "No"} {data.lastName ?? "Name"}
        </h1>

        <span className="mt-1 text-sm font-medium text-muted-foreground">
          {data.designation || "Recruiter"}
        </span>

        <Badge
          variant="outline"
          className={`mt-3 gap-1.5 px-3 py-0.5 text-[11px] font-semibold ${roleBadgeClass}`}
        >
          <ShieldCheck className="size-3" />
          {roleLabel}
        </Badge>
      </div>

      <div className="px-5 py-4">
        <Separator />
      </div>

      {/* Info Items */}
      <div className="flex flex-1 flex-col gap-3 px-5">
        <div className="min-w-0 rounded-xl border bg-card/50 p-3">
          <InfoItem
            Icon={Mail}
            title="Email"
            size="sm"
            value={
              <span className="block truncate" title={data.email}>
                {data.email}
              </span>
            }
          />
        </div>
        <div className="min-w-0 rounded-xl border bg-card/50 p-3">
          <InfoItem
            Icon={Calendar}
            title="Joined"
            size="sm"
            value={data.createdAt && format(new Date(data.createdAt), "dd MMM yyyy")}
          />
        </div>
        <div className="min-w-0 rounded-xl border bg-card/50 p-3">
          <InfoItem
            Icon={Clock}
            title="Updated"
            size="sm"
            value={data.updatedAt && format(new Date(data.updatedAt), "dd MMM yyyy")}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 p-5 pt-6">
        <Button asChild variant="outline" className="h-10 w-full gap-2 font-semibold">
          <Link href={`/profile/${data.userId}`}>
            <ExternalLink className="size-4" />
            <span>Public Profile</span>
          </Link>
        </Button>

        <Button
          onClick={onEdit}
          className="h-10 w-full gap-2 gradient-background font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:text-white"
          variant="outline"
        >
          <Pen className="size-4" />
          <span>Edit Profile</span>
        </Button>
      </div>
    </div>
  );
};

export default ProfileSidebar;

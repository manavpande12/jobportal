"use client";

import { FeaturedBadge } from "@/common/components/featured-badge";
import InitialsAvatar from "@/common/components/initials-avatar";
import InfoItem from "@/common/components/info-item";
import SkillBadgeList from "@/common/components/skill/SkillBadgeList";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { useGetUser } from "@/common/hooks/useUser";
import { format } from "date-fns";
import { Calendar, ExternalLink, Mail, Pen, Sparkles } from "lucide-react";
import Link from "next/link";
import { JobSeekerProfileResponse } from "../../types/jobseeker.types";

const ProfileSidebar = ({
  data,
  onEdit,
}: {
  data: JobSeekerProfileResponse;
  onEdit: () => void;
}) => {
  const { data: user } = useGetUser();

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      {/* Compact Profile Card (~50% height) */}
      <div className="relative flex shrink-0 flex-col overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow duration-200 hover:shadow-md">
        <div className="relative h-14 w-full bg-linear-to-br from-primary/20 via-primary/10 to-secondary/10">
          <div className="pointer-events-none absolute -top-8 -right-8 size-24 rounded-full bg-primary/20 blur-2xl" />
        </div>

        <div className="relative -mt-12 flex flex-col items-center px-4 text-center">
          <InitialsAvatar
            name={`${data.firstName ?? ""} ${data.lastName ?? ""}`.trim() || data.email}
            src={data.profilePictureUrl ?? user?.profilePictureUrl}
            size="l"
            className="size-24! border-4 border-background shadow-md ring-1 ring-border/50"
          />

          <h1 className="mt-2.5 text-lg font-bold leading-tight text-foreground">
            {data.firstName ?? "No"} {data.lastName ?? "Name"}
          </h1>

          {data.featured && <FeaturedBadge className="mt-1.5" />}

          <span className="mt-0.5 line-clamp-1 text-xs font-medium text-muted-foreground">
            {data.headline || "Job Seeker"}
          </span>
        </div>

        <div className="px-4 py-3">
          <Separator />
        </div>

        <div className="flex flex-col gap-2 px-4">
          <div className="min-w-0 rounded-lg border bg-card/50 px-2.5 py-2">
            <InfoItem
              Icon={Mail}
              title="Email"
              size="sm"
              value={
                <span className="block truncate text-xs" title={data.email}>
                  {data.email}
                </span>
              }
            />
          </div>
          <div className="min-w-0 rounded-lg border bg-card/50 px-2.5 py-2">
            <InfoItem
              Icon={Calendar}
              title="Joined"
              size="sm"
              value={
                <span className="text-xs">
                  {data.createdAt && format(new Date(data.createdAt), "dd MMM yyyy")}
                </span>
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 p-4 pt-3">
          {user?.id && (
            <Button asChild variant="outline" size="sm" className="h-9 gap-1.5 text-xs font-semibold">
              <Link href={`/profile/${user.id}`}>
                <ExternalLink className="size-3.5" />
                <span>Public</span>
              </Link>
            </Button>
          )}

          <Button
            onClick={onEdit}
            size="sm"
            className={`h-9 gap-1.5 gradient-background text-xs font-semibold text-white shadow-sm hover:opacity-95 hover:text-white ${
              user?.id ? "" : "col-span-2"
            }`}
            variant="outline"
          >
            <Pen className="size-3.5" />
            <span>Edit Profile</span>
          </Button>
        </div>
      </div>

      {/* Prominent Skills Card (~50% height) */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-xl border bg-background p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg highlight-brand">
            <Sparkles className="size-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold leading-tight">Skills ({data.skills?.length ?? 0})</h2>
            <p className="text-[11px] text-muted-foreground">Core strengths &amp; expertise</p>
          </div>
        </div>
        <Separator />
        <div className="flex-1 overflow-y-auto scrollbar-none">
          <SkillBadgeList
            skills={data.skills ?? []}
            emptyMessage="No skills added yet. Click Edit Profile to add your top skills."
            size="sm"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileSidebar;

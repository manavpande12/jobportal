"use client";

import InfoItem from "@/common/components/info-item";
import InitialsAvatar from "@/common/components/initials-avatar";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { copyLink } from "@/common/utils/share";
import UserNotFound from "@/features/shared/components/UserNotFound";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ExternalLink,
  Factory,
  Globe,
  Mail,
  Share2,
  Users,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useGetRecruiterPublicProfile } from "../../hooks/useRecruiterProfile";

type Prop = {
  id: string;
};

export default function ProfileView({ id }: Prop) {
  const { data, isLoading, isError } = useGetRecruiterPublicProfile(id);

  if (isLoading) {
    return (
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 xl:h-[calc(100dvh-6.5rem)] xl:flex-none xl:flex-row">
        <Skeleton className="h-96 w-full shrink-0 rounded-xl bg-background xl:h-full xl:w-80" />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Skeleton className="min-h-64 flex-1 rounded-xl bg-background" />
          <Skeleton className="h-24 shrink-0 rounded-xl bg-background" />
        </div>
      </div>
    );
  }

  if (isError || !data) return <UserNotFound />;

  const fullName = `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();

  const handleShare = async () => {
    const copied = await copyLink(window.location.href);
    if (copied) {
      toast.success("Link copied to your clipboard.");
    } else {
      toast.error("Unable to copy link.");
    }
  };

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-4 xl:h-[calc(100dvh-6.5rem)] xl:flex-none xl:min-h-0 xl:flex-row xl:overflow-hidden">
      {/* Left Sidebar (matches Recruiter Dashboard ProfileSidebar) */}
      <aside className="relative flex w-full shrink-0 flex-col overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow duration-200 hover:shadow-md xl:h-full xl:min-h-0 xl:w-80">
        {/* Top Accent Banner */}
        <div className="relative h-24 w-full shrink-0 bg-linear-to-br from-primary/20 via-primary/10 to-secondary/10">
          <div className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-primary/20 blur-2xl" />
        </div>

        {/* Avatar + Identity */}
        <div className="relative -mt-12 flex flex-col items-center px-5 text-center">
          <InitialsAvatar
            name={fullName || data.email}
            src={data.profilePictureUrl}
            size="l"
            className="size-24! border-4 border-background shadow-md ring-1 ring-border/50"
          />

          <h1 className="mt-3 text-xl font-bold leading-tight text-foreground">
            {fullName || "~"}
          </h1>

          <span className="mt-1 text-sm font-medium text-muted-foreground">
            {data.designation || "Talent Recruiter"}
          </span>

          <Badge
            variant="outline"
            className="mt-3 gap-1.5 highlight-brand border px-3 py-0.5 text-[11px] font-semibold"
          >
            <BriefcaseBusiness className="size-3" />
            Recruiter
          </Badge>
        </div>

        <div className="px-5 py-4">
          <Separator />
        </div>

        {/* Info Items */}
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 scrollbar-none">
          <div className="min-w-0 rounded-xl border bg-card/50 p-3">
            <InfoItem
              Icon={Mail}
              title="Email"
              size="sm"
              value={
                <span className="block truncate" title={data.email}>
                  {data.email || "~"}
                </span>
              }
            />
          </div>

          <div className="min-w-0 rounded-xl border bg-card/50 p-3">
            <InfoItem
              Icon={BriefcaseBusiness}
              title="Designation"
              size="sm"
              value={data.designation || "Recruiter"}
            />
          </div>

          {data.companyName && (
            <div className="min-w-0 rounded-xl border bg-card/50 p-3">
              <InfoItem
                Icon={Building2}
                title="Company"
                size="sm"
                value={data.companyName}
              />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 flex-col gap-2 p-5 pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={handleShare}
            className="h-10 w-full cursor-pointer gap-2 font-semibold"
          >
            <Share2 className="size-4" />
            <span>Share Profile</span>
          </Button>

          <Button
            asChild
            className="h-10 w-full gap-2 gradient-background font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:text-white"
          >
            <Link
              href={data.email ? `mailto:${data.email}` : "#"}
              onClick={(e) => !data.email && e.preventDefault()}
            >
              <Mail className="size-4" />
              <span>Contact</span>
            </Link>
          </Button>
        </div>
      </aside>

      {/* Right Content Panel (matches Recruiter Dashboard right column) */}
      <div className="flex min-w-0 flex-1 flex-col gap-4 xl:h-full xl:min-h-0">
        {/* Affiliated Company Card */}
        <section className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto rounded-xl border bg-background p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-10 items-center justify-center rounded-xl highlight-brand">
                <Building2 className="size-5" />
              </div>
              <div>
                <h2 className="text-base font-bold leading-tight">Affiliated Company</h2>
                <p className="text-xs text-muted-foreground">Organization &amp; hiring profile</p>
              </div>
            </div>

            {data.companySlug && (
              <Button asChild variant="outline" size="sm" className="gap-1.5 text-xs font-semibold">
                <Link href={`/companies/${data.companySlug}`}>
                  View Company
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            )}
          </div>

          <Separator />

          {data.companyName ? (
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold tracking-tight text-foreground">
                  {data.companyName}
                </h3>
                {data.companyHeadline && (
                  <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {data.companyHeadline}
                  </p>
                )}
                {data.companyDomain && (
                  <Link
                    href={data.companyDomain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <Globe className="size-3.5" />
                    <span>{data.companyDomain}</span>
                    <ExternalLink className="size-3 opacity-70" />
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border bg-card/50 p-4">
                  <InfoItem
                    Icon={Factory}
                    title="Industry"
                    size="sm"
                    rounded="square"
                    value={data.companyIndustry || "-"}
                  />
                </div>
                <div className="rounded-xl border bg-card/50 p-4">
                  <InfoItem
                    Icon={Users}
                    title="Company Size"
                    size="sm"
                    rounded="square"
                    value={data.companySize ?? "-"}
                  />
                </div>
                <div className="rounded-xl border bg-card/50 p-4">
                  <InfoItem
                    Icon={CalendarCheck}
                    title="Founded"
                    size="sm"
                    rounded="square"
                    value={data.companyFoundedYear ?? "-"}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-primary/25 bg-card/40 p-8 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 highlight-brand shadow-sm">
                <Building2 className="size-7 text-primary" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">No company linked yet</p>
                <p className="text-xs text-muted-foreground">
                  This recruiter has not associated their profile with a company.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Quick Links Card */}
        <section className="flex shrink-0 flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 shadow-sm sm:px-6">
          <div>
            <h2 className="text-sm font-bold text-foreground">Explore Opportunities</h2>
            <p className="text-xs text-muted-foreground">
              Browse active openings and learn more about the hiring team.
            </p>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            {data.companySlug && (
              <Button asChild variant="outline" size="sm" className="flex-1 gap-1.5 sm:flex-none">
                <Link href={`/companies/${data.companySlug}`}>
                  <Building2 className="size-3.5" />
                  Company Page
                </Link>
              </Button>
            )}
            <Button
              asChild
              size="sm"
              className="flex-1 gap-1.5 gradient-background text-white hover:opacity-95 hover:text-white sm:flex-none"
            >
              <Link href="/jobs">
                <BriefcaseBusiness className="size-3.5" />
                Browse Jobs
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

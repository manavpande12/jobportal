"use client";

import InfoItem from "@/common/components/info-item";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { copyLink } from "@/common/utils/share";
import { format } from "date-fns";
import {
  BriefcaseBusiness,
  Building2,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Factory,
  Globe,
  Landmark,
  Share2,
  Users,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useGetPublicCompany } from "../hooks/useCompany";
import CompanyPublicJobsCarousel from "./CompanyPublicJobsCarousel";

type Props = {
  slug: string;
};

export default function CompanyPublicProfile({ slug }: Props) {
  const { data, isLoading, isError } = useGetPublicCompany(slug);

  if (isLoading) {
    return (
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 xl:h-[calc(100dvh-6.5rem)] xl:flex-none xl:flex-row">
        <Skeleton className="h-96 w-full shrink-0 rounded-xl bg-background xl:h-full xl:w-80" />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Skeleton className="h-44 shrink-0 rounded-xl bg-background" />
          <Skeleton className="min-h-64 flex-1 rounded-xl bg-background" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-3 rounded-xl border bg-background p-12 text-center shadow-sm">
        <Building2 className="size-12 text-muted-foreground" />
        <h1 className="text-2xl font-bold">Company Not Found</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          This company profile may not exist, is pending verification, or has been removed.
        </p>
        <Button asChild className="mt-2 gradient-background text-white">
          <Link href="/jobs">Browse Open Jobs</Link>
        </Button>
      </div>
    );
  }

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
      {/* Left Sidebar (matches Dashboard ProfileSidebar) */}
      <aside className="relative flex w-full shrink-0 flex-col overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow duration-200 hover:shadow-md xl:h-full xl:min-h-0 xl:w-80">
        {/* Top Accent Banner */}
        <div className="relative h-24 w-full shrink-0 bg-linear-to-br from-primary/20 via-primary/10 to-secondary/10">
          <div className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-primary/20 blur-2xl" />
        </div>

        {/* Logo + Identity */}
        <div className="relative -mt-12 flex flex-col items-center px-5 text-center">
          <div className="flex size-24 shrink-0 items-center justify-center rounded-2xl border-4 border-background bg-card shadow-md ring-1 ring-border/50">
            <Landmark className="size-10 text-primary" />
          </div>

          <h1 className="mt-3 text-xl font-bold leading-tight text-foreground">{data.name}</h1>

          <Badge
            variant="outline"
            className="mt-2 gap-1 highlight-success border px-2.5 py-0.5 text-[11px] font-semibold"
          >
            <CheckCircle2 className="size-3" />
            Verified Company
          </Badge>

          {data.domain && (
            <Link
              href={data.domain}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex max-w-full items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <Globe className="size-3.5 shrink-0" />
              <span className="truncate">{data.domain}</span>
              <ExternalLink className="size-3 shrink-0 opacity-70" />
            </Link>
          )}
        </div>

        <div className="px-5 py-4">
          <Separator />
        </div>

        {/* Info Items */}
        <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 scrollbar-none">
          <div className="min-w-0 rounded-xl border bg-card/50 p-3">
            <InfoItem Icon={Factory} title="Industry" size="sm" value={data.industry || "-"} />
          </div>
          <div className="min-w-0 rounded-xl border bg-card/50 p-3">
            <InfoItem
              Icon={Users}
              title="Company Size"
              size="sm"
              value={data.companySize ?? "-"}
            />
          </div>
          <div className="min-w-0 rounded-xl border bg-card/50 p-3">
            <InfoItem
              Icon={CalendarCheck}
              title="Founded"
              size="sm"
              value={data.foundedYear ?? "-"}
            />
          </div>
          <div className="min-w-0 rounded-xl border bg-card/50 p-3">
            <InfoItem
              Icon={Calendar}
              title="Joined JobXpa"
              size="sm"
              value={data.createdAt ? format(new Date(data.createdAt), "MMM yyyy") : "-"}
            />
          </div>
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

          {data.domain && (
            <Button
              asChild
              className="h-10 w-full gap-2 gradient-background font-semibold text-white shadow-sm transition-all hover:opacity-95 hover:text-white"
            >
              <Link href={data.domain} target="_blank" rel="noopener noreferrer">
                <Globe className="size-4" />
                <span>Visit Website</span>
              </Link>
            </Button>
          )}
        </div>
      </aside>

      {/* Right Content Panel */}
      <div className="flex min-w-0 flex-1 flex-col gap-4 xl:h-full xl:min-h-0">
        {/* About Card */}
        <section className="flex shrink-0 flex-col gap-4 rounded-xl border bg-background p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-10 items-center justify-center rounded-xl highlight-brand">
                <Building2 className="size-5" />
              </div>
              <div>
                <h2 className="text-base font-bold leading-tight">About {data.name}</h2>
                <p className="text-xs text-muted-foreground">Company overview &amp; culture</p>
              </div>
            </div>

            <Button asChild variant="outline" size="sm" className="w-fit gap-1.5 text-xs font-semibold">
              <Link href="/jobs">
                <BriefcaseBusiness className="size-3.5" />
                Browse Jobs
              </Link>
            </Button>
          </div>

          <Separator />

          <p className="text-sm leading-7 text-muted-foreground">
            {data.headline ||
              `${data.name} operates in the ${data.industry} industry with a team of ${data.companySize} professionals.`}
          </p>
        </section>

        {/* Active Jobs Carousel */}
        <CompanyPublicJobsCarousel
          slug={data.slug}
          companyName={data.name}
          className="min-h-0 flex-1 overflow-y-auto"
        />
      </div>
    </div>
  );
}

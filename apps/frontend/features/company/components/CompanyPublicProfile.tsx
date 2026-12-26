"use client";

import InfoItem from "@/common/components/info-item";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { getColorFromText, hsl } from "@/common/constants/color";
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
      <div className="mx-auto w-full max-w-5xl space-y-5">
        <Skeleton className="h-64 rounded-2xl bg-background" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl bg-background" />
          ))}
        </div>
        <Skeleton className="h-44 rounded-2xl bg-background" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center gap-3 rounded-2xl border bg-background p-12 text-center shadow-sm">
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

  const hslClr = hsl(getColorFromText(data.name));

  const handleShare = async () => {
    const copied = await copyLink(window.location.href);
    if (copied) {
      toast.success("Link copied to your clipboard.");
    } else {
      toast.error("Unable to copy link.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 space-y-5">
      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-2xl border bg-background shadow-sm">
        <div className="relative h-36 bg-linear-to-r from-primary/15 via-primary/5 to-background sm:h-44">
          <div
            className="absolute -right-10 -top-24 size-64 rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: hslClr }}
          />
          <div
            className="absolute -bottom-24 left-1/3 size-56 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: hslClr }}
          />
        </div>

        <div className="relative px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-2xl border-4 border-background bg-card shadow-md">
                <Landmark className="size-11 text-primary" />
              </div>

              <div className="space-y-1.5 pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{data.name}</h1>
                  <Badge
                    variant="outline"
                    className="gap-1 highlight-success border px-2.5 py-0.5 text-[11px] font-semibold"
                  >
                    <CheckCircle2 className="size-3" />
                    Verified
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground sm:text-base">{data.headline}</p>
                {data.domain && (
                  <Link
                    href={data.domain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <Globe className="size-3.5" />
                    <span>{data.domain}</span>
                    <ExternalLink className="size-3 opacity-70" />
                  </Link>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:pb-1">
              {data.domain && (
                <Button asChild className="flex-1 gradient-background text-white sm:flex-none">
                  <Link href={data.domain} target="_blank" rel="noopener noreferrer">
                    <Globe className="size-4" />
                    Website
                  </Link>
                </Button>
              )}
              <Button variant="outline" onClick={handleShare} className="flex-1 sm:flex-none">
                <Share2 className="size-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem Icon={Factory} title="Industry" size="sm" rounded="square" value={data.industry} />
        </div>
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem Icon={Users} title="Company Size" size="sm" rounded="square" value={data.companySize} />
        </div>
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem
            Icon={CalendarCheck}
            title="Founded"
            size="sm"
            rounded="square"
            value={data.foundedYear}
          />
        </div>
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem
            Icon={Calendar}
            title="Joined JobPortal"
            size="sm"
            rounded="square"
            value={data.createdAt ? format(new Date(data.createdAt), "MMM yyyy") : "—"}
          />
        </div>
      </div>

      {/* Overview Card */}
      <section className="flex flex-col gap-4 rounded-2xl border bg-background p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
              <Building2 className="size-4" />
            </div>
            <h2 className="text-lg font-bold">About {data.name}</h2>
          </div>

          <Button asChild variant="outline" size="sm" className="w-fit gap-1.5">
            <Link href="/jobs">
              <BriefcaseBusiness className="size-4" />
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
      <CompanyPublicJobsCarousel slug={data.slug} companyName={data.name} />
    </div>
  );
}

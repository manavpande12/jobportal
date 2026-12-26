"use client";

import InfoItem from "@/common/components/info-item";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { socialIcons } from "@/common/constants/icon";
import { copyLink, getSocialShareUrl } from "@/common/utils/share";
import { CompanyPublicResponse } from "@/features/company/types/company";
import { JobPostStatus } from "@/features/jobpost/types/jobpost.types";
import { format } from "date-fns";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  CalendarDays,
  Factory,
  Globe,
  Sparkle,
  Users,
} from "lucide-react";
import Link from "next/link";
import { CSSProperties } from "react";
import { toast } from "sonner";
import { JobsResponse } from "../types/jobs.types";
import JobApplicationAction from "./JobApplicationAction";

type Props = {
  job: JobsResponse;
  company?: CompanyPublicResponse;
  clr: { h: number; s: number; l: number };
  boxClr: CSSProperties;
  neBoxClr: CSSProperties;
};

export default function JobDetailSidebar({ job, company, clr, boxClr, neBoxClr }: Props) {
  const isActive = job.status === JobPostStatus.ACTIVE;

  const handleSocialShare = (platform: string) => {
    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      (typeof window !== "undefined" ? window.location.origin : "");
    const url = `${baseUrl}/jobs/${job.slug}/${job.id}`;
    const title = `${job.title} at ${job.companyName}`;

    if (platform === "Copy Link") {
      copyLink(url).then((copied) =>
        copied
          ? toast.success("Link copied to your clipboard.")
          : toast.error("Unable to copy job link")
      );
      return;
    }

    const shareUrl = getSocialShareUrl(platform, url, title);
    if (!shareUrl) {
      toast.error(`Sharing on ${platform} is not supported.`);
      return;
    }
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <aside className="flex min-h-0 flex-col gap-3 xl:col-span-4 xl:h-full xl:overflow-hidden">
      {/* Action & Share Card */}
      <div className="shrink-0 flex flex-col gap-2.5 rounded-2xl border bg-background p-4 shadow-sm">
        <JobApplicationAction jobPostId={job.id} isActive={isActive} style={neBoxClr} />

        <Button asChild variant="outline" className="h-9 w-full justify-between text-sm font-semibold">
          <Link href={`/companies/${job.slug}`}>
            <span className="inline-flex items-center gap-2">
              <Building2 className="size-4 text-primary" />
              View Company
            </span>
            <ArrowRight className="size-4" />
          </Link>
        </Button>

        <Separator />

        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Share
          </span>
          <div className="flex flex-wrap gap-1.5">
            {socialIcons.map(({ icon: Icon, label }) => (
              <button
                key={label}
                type="button"
                title={label}
                aria-label={`Share job on ${label}`}
                onClick={() => handleSocialShare(label)}
                style={boxClr}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full border transition-transform hover:scale-105"
              >
                <Icon className="size-3.5" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Overview Card */}
      <div className="shrink-0 flex flex-col gap-2.5 rounded-2xl border bg-background p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div style={boxClr} className="flex size-8 items-center justify-center rounded-lg border">
            <BriefcaseBusiness className="size-4" />
          </div>
          <h2 className="text-sm font-bold">Overview</h2>
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-2.5">
          <InfoItem
            size="sm"
            rounded="square"
            Icon={CalendarDays}
            title="Published"
            value={
              <span className="text-xs">
                {job.publishedOn ? format(new Date(job.publishedOn), "dd MMM yyyy") : "—"}
              </span>
            }
            color={clr}
          />
          {company?.industry && (
            <InfoItem
              size="sm"
              rounded="square"
              Icon={Factory}
              title="Industry"
              value={<span className="block truncate text-xs">{company.industry}</span>}
              color={clr}
            />
          )}
          {company?.companySize && (
            <InfoItem
              size="sm"
              rounded="square"
              Icon={Users}
              title="Size"
              value={<span className="text-xs">{company.companySize}</span>}
              color={clr}
            />
          )}
          {company?.foundedYear && (
            <InfoItem
              size="sm"
              rounded="square"
              Icon={CalendarCheck}
              title="Founded"
              value={<span className="text-xs">{company.foundedYear}</span>}
              color={clr}
            />
          )}
        </div>

        {company?.domain && (
          <div className="pt-1">
            <InfoItem
              size="sm"
              rounded="square"
              Icon={Globe}
              title="Website"
              value={
                <Link
                  href={company.domain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-xs text-primary hover:underline"
                >
                  {company.domain}
                </Link>
              }
              color={clr}
            />
          </div>
        )}
      </div>

      {/* Skills Card — only the inner chips list scrolls if overflowing */}
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 rounded-2xl border bg-background p-4 shadow-sm">
        <div className="shrink-0 flex items-center gap-2">
          <div style={boxClr} className="flex size-8 items-center justify-center rounded-lg border">
            <Sparkle className="size-4" />
          </div>
          <h2 className="text-sm font-bold">Required Skills ({job.skills.length})</h2>
        </div>

        <Separator className="shrink-0" />

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-none">
          <div className="flex flex-wrap gap-1.5">
            {job.skills.map((s) => (
              <span
                key={s.id}
                style={boxClr}
                className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

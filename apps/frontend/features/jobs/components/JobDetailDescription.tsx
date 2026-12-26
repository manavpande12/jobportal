"use client";

import RichTextViewer from "@/common/components/editor/RichTextViewer";
import { Badge } from "@/common/components/ui/badge";
import { hsl } from "@/common/constants/color";
import { renderJobIcon } from "@/common/constants/icon";
import { CompanyPublicResponse } from "@/features/company/types/company";
import { JobPostStatus } from "@/features/jobpost/types/jobpost.types";
import { format } from "date-fns";
import { Building2, CalendarDays, Factory, Sparkle } from "lucide-react";
import Link from "next/link";
import { CSSProperties } from "react";
import { JobsResponse } from "../types/jobs.types";

type Props = {
  job: JobsResponse;
  company?: CompanyPublicResponse;
  clr: { h: number; s: number; l: number };
  boxClr: CSSProperties;
};

export default function JobDetailDescription({ job, company, clr, boxClr }: Props) {
  const isActive = job.status === JobPostStatus.ACTIVE;

  return (
    <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl border bg-background shadow-sm xl:col-span-8 xl:h-full">
      <div className="shrink-0 border-b p-4 sm:p-5">
        <div className="flex items-start gap-3.5 sm:gap-4">
          <div
            style={boxClr}
            className="flex size-14 shrink-0 items-center justify-center rounded-xl border sm:size-16"
          >
            {renderJobIcon(job.title, { className: "size-6 sm:size-7" })}
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/companies/${job.slug}`}
                style={{ color: hsl(clr) }}
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide hover:underline"
              >
                <Building2 className="size-3.5" />
                {job.companyName}
              </Link>
              <Badge
                variant="outline"
                className={`border text-[10px] font-semibold ${
                  isActive ? "highlight-success" : "highlight-destructive"
                }`}
              >
                {job.status}
              </Badge>
            </div>

            <h1 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
              {job.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="size-3.5" />
                Posted{" "}
                {job.publishedOn
                  ? format(new Date(job.publishedOn), "dd MMM yyyy")
                  : "Recently"}
              </span>
              {company?.industry && (
                <span className="inline-flex items-center gap-1">
                  <Factory className="size-3.5" />
                  {company.industry}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Sparkle className="size-3.5" />
                {job.skills.length} skills
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 p-4 sm:p-6 xl:overflow-y-auto scrollbar-none">
        <RichTextViewer html={job.description} color={hsl(clr)} />
      </div>
    </article>
  );
}

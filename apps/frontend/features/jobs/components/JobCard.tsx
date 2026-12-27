"use client";

import { FeaturedBadge } from "@/common/components/featured-badge";
import { Card, CardContent } from "@/common/components/ui/card";
import { getColorFromText, hsl } from "@/common/constants/color";
import { renderJobIcon } from "@/common/constants/icon";
import { getPlainText } from "@/common/utils/html";
import { format } from "date-fns";
import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { JobsResponse } from "../types/jobs.types";

type Prop = { data: JobsResponse };

export default function JobCard({ data }: Prop) {
  const clr = getColorFromText(`${data.title}-${data.id}`);
  const boxClr = {
    backgroundColor: hsl(clr, 0.08),
    borderColor: hsl(clr, 0.18),
    color: hsl(clr),
  };
  const jobUrl = `/jobs/${data.slug}/${data.id}`;

  return (
    <Link href={jobUrl} className="group block h-full min-w-0 focus:outline-none">
      <Card className="relative flex h-full flex-col overflow-hidden border bg-background p-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg group-focus-visible:ring-2 group-focus-visible:ring-primary/40">
        <div
          style={{
            background: `radial-gradient(circle, ${hsl(clr, 0.18)} 0%, transparent 65%)`,
          }}
          className="pointer-events-none absolute -bottom-16 -right-12 size-40 rounded-full blur-3xl"
        />

        <CardContent className="relative z-10 flex h-full min-w-0 flex-col gap-2 p-2.5 sm:gap-3 sm:p-4">
          {/* Top Row: Icon + Company + Date */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div
              style={boxClr}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg border sm:size-11 sm:rounded-xl"
            >
              {renderJobIcon(data.title, { className: "size-4 sm:size-5" })}
            </div>
            <div className="min-w-0 flex-1">
              <p
                style={{ color: hsl(clr) }}
                className="truncate text-[10px] font-semibold uppercase tracking-wide sm:text-xs"
              >
                {data.companyName}
              </p>
              <p className="inline-flex items-center gap-1 text-[10px] text-muted-foreground sm:text-[11px]">
                <CalendarDays className="size-2.5 shrink-0 sm:size-3" />
                {data.publishedOn ? format(new Date(data.publishedOn), "dd MMM yyyy") : "Recently"}
              </p>
            </div>
          </div>

          {/* Title & Description */}
          <div className="space-y-1">
            {data.earlyAccess && <FeaturedBadge label="Early Access" className="mb-1 w-fit px-2 py-0 text-[9px] sm:text-[10px]" />}
            <h2 className="line-clamp-2 text-xs font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-base">
              {data.title}
            </h2>
            <p className="line-clamp-2 text-[11px] leading-snug text-muted-foreground sm:text-xs sm:leading-relaxed">
              {getPlainText(data.description)}
            </p>
          </div>

          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-1 pt-0.5 sm:gap-1.5 sm:pt-1">
              {data.skills.slice(0, 2).map((s) => (
                <span
                  key={s.id}
                  style={boxClr}
                  className="max-w-full truncate rounded-md border px-1.5 py-0.5 text-[10px] font-semibold sm:px-2 sm:text-[11px]"
                >
                  {s.name}
                </span>
              ))}
              {data.skills.length > 2 && (
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:px-2 sm:text-[11px]">
                  +{data.skills.length - 2}
                </span>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

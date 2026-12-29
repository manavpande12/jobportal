"use client";

import { Badge } from "@/common/components/ui/badge";
import { Card, CardContent } from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { hsl } from "@/common/constants/color";
import { getIconFromText, jobIcons } from "@/common/constants/icon";
import {
  APPLICATION_STATUS_CONFIG,
  ApplicationResponse,
  ApplicationStatus,
} from "@/features/application/types/application.types";
import { format } from "date-fns";
import { ArrowRight, CalendarDays } from "lucide-react";
import Link from "next/link";
import ApplicationEmpty from "./ApplicationEmpty";
import ApplicationSkeleton from "./ApplicationSkeleton";

const STATUS_PROGRESS: Record<ApplicationStatus, number> = {
  [ApplicationStatus.APPLIED]: 25,
  [ApplicationStatus.UNDER_REVIEW]: 50,
  [ApplicationStatus.SHORTLISTED]: 75,
  [ApplicationStatus.HIRED]: 100,
  [ApplicationStatus.REJECTED]: 100,
};

const PROGRESS_STEPS = [
  { label: "Applied", threshold: 25 },
  { label: "Review", threshold: 50 },
  { label: "Shortlisted", threshold: 75 },
  { label: "Hired", threshold: 100 },
];

type Prop = { data: ApplicationResponse[]; loading: boolean };

export function ApplicationList({ data, loading }: Prop) {
  if (loading) {
    return <ApplicationSkeleton />;
  }
  if (!data.length) {
    return <ApplicationEmpty />;
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((application) => {
        const status = APPLICATION_STATUS_CONFIG[application.status];
        const StatusIcon = status.icon;
        const boxClr = {
          backgroundColor: hsl(status.color, 0.08),
          borderColor: hsl(status.color, 0.2),
          color: hsl(status.color),
        };
        const Icon = getIconFromText(application.jobPost.title, jobIcons);
        const jobUrl = `/jobs/${application.jobPost.companySlug}/${application.jobPost.id}`;
        const progress = STATUS_PROGRESS[application.status] ?? 25;
        const isRejected = application.status === ApplicationStatus.REJECTED;
        const skills = application.jobPost.skills ?? [];

        return (
          <Link
            key={application.id}
            href={jobUrl}
            className="group block h-full min-w-0 focus:outline-none"
          >
            <Card className="relative flex h-full flex-col overflow-hidden border bg-background p-0 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg group-focus-visible:ring-2 group-focus-visible:ring-primary/40">
              {/* Subtle Radial Glow */}
              <div
                style={{
                  background: `radial-gradient(circle, ${hsl(status.color, 0.22)} 0%, transparent 65%)`,
                }}
                className="pointer-events-none absolute -bottom-16 -right-12 size-44 rounded-full blur-3xl"
              />

              {/* Decorative Watermark Icon */}
              <Icon
                aria-hidden="true"
                style={{ color: hsl(status.color, 0.07) }}
                className="pointer-events-none absolute -bottom-4 -right-4 size-24 transition-transform duration-300 group-hover:scale-110 sm:size-28"
              />

              <CardContent className="relative z-10 flex h-full min-w-0 flex-col gap-2.5 p-3 sm:gap-3 sm:p-4">
                {/* Status Badge */}
                <Badge
                  variant="outline"
                  className={`w-fit border text-[10px] font-semibold ${status.className}`}
                >
                  <StatusIcon className="size-3" />
                  {status.label}
                </Badge>

                {/* Icon + Company + Title */}
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <div
                    style={boxClr}
                    className="flex size-9 shrink-0 items-center justify-center rounded-xl border shadow-xs sm:size-11"
                  >
                    <Icon className="size-4 sm:size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      style={{ color: hsl(status.color) }}
                      className="truncate text-[10px] font-bold uppercase tracking-wide sm:text-xs"
                    >
                      {application.jobPost.companyName}
                    </p>
                    <h2 className="line-clamp-1 text-xs font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:line-clamp-2 sm:text-base">
                      {application.jobPost.title}
                    </h2>
                  </div>
                </div>

                {/* Skills: 2 on mobile, up to 4 on desktop */}
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {skills.slice(0, 4).map((skill, idx) => (
                      <span
                        key={skill.id}
                        style={boxClr}
                        className={`max-w-full truncate rounded-md border px-1.5 py-0.5 text-[10px] font-semibold sm:px-2 sm:text-[11px] ${
                          idx >= 2 ? "hidden sm:inline-flex" : "inline-flex"
                        }`}
                      >
                        {skill.name}
                      </span>
                    ))}
                    {skills.length > 2 && (
                      <span className="inline-flex sm:hidden rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        +{skills.length - 2}
                      </span>
                    )}
                    {skills.length > 4 && (
                      <span className="hidden sm:inline-flex rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                        +{skills.length - 4}
                      </span>
                    )}
                  </div>
                )}

                {/* Status Progress Bar with Hover Steps */}
                <div className="group/progress mt-auto space-y-1.5 pt-1">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      style={{
                        width: `${progress}%`,
                        backgroundColor: hsl(status.color),
                      }}
                      className="h-full rounded-full transition-all duration-300"
                    />
                  </div>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-200 group-hover/progress:grid-rows-[1fr] group-hover/progress:opacity-100">
                    <div className="overflow-hidden">
                      {isRejected ? (
                        <p
                          style={{ color: hsl(status.color) }}
                          className="pt-0.5 text-[10px] font-semibold"
                        >
                          Application not selected
                        </p>
                      ) : (
                        <div className="flex items-center justify-between gap-1 pt-0.5 text-[9px] font-semibold sm:text-[10px]">
                          {PROGRESS_STEPS.map((step) => {
                            const reached = progress >= step.threshold;
                            return (
                              <span
                                key={step.label}
                                style={reached ? { color: hsl(status.color) } : undefined}
                                className={reached ? "truncate" : "truncate text-muted-foreground/60"}
                              >
                                {step.label}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Footer: Date + View Hint */}
                <div className="flex items-center justify-between gap-2 text-[10px] text-muted-foreground sm:text-xs">
                  <span className="inline-flex min-w-0 items-center gap-1 truncate">
                    <CalendarDays className="size-3 shrink-0" />
                    {application.appliedAt
                      ? format(new Date(application.appliedAt), "dd MMM yyyy")
                      : "-"}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-foreground transition-colors group-hover:text-primary">
                    <span className="hidden sm:inline">View</span>
                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

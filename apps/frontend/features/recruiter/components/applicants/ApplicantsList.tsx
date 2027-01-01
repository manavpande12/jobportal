"use client";

import { FeaturedBadge } from "@/common/components/featured-badge";
import InitialsAvatar from "@/common/components/initials-avatar";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent } from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { getColorFromText, hsl } from "@/common/constants/color";
import {
  APPLICATION_STATUS_CONFIG,
  ApplicationResponse,
  ApplicationStatus,
} from "@/features/application/types/application.types";
import { format } from "date-fns";
import { BriefcaseBusiness, CalendarDays, ExternalLink, Mail, Sparkles, User } from "lucide-react";
import Link from "next/link";
import ApplicationEmpty from "./ApplicantsEmpty";
import ApplicationSkeleton from "./ApplicantsSkeleton";
import ApplicantsStatusUpdate from "./ApplicantsStatusUpdate";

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

export function ApplicantsList({ data, loading }: Prop) {
  if (loading) {
    return <ApplicationSkeleton />;
  }
  if (!data.length) {
    return <ApplicationEmpty />;
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((application) => {
        const status = APPLICATION_STATUS_CONFIG[application.status];
        const StatusIcon = status.icon;
        const fullName =
          `${application.jobseeker.firstName} ${application.jobseeker.lastName}`.trim();
        const clr = getColorFromText(fullName);
        const boxClr = {
          backgroundColor: hsl(clr, 0.08),
          borderColor: hsl(clr, 0.2),
          color: hsl(clr),
        };
        const skills = application.jobseeker.skills ?? [];
        const progress = STATUS_PROGRESS[application.status] ?? 25;
        const isRejected = application.status === ApplicationStatus.REJECTED;

        const matchPercent = application.skillMatchPercentage ?? 0;
        const matchedCount = application.matchedSkillsCount ?? 0;
        const totalRequired = application.totalRequiredSkills ?? 0;
        const matchClass =
          matchPercent >= 70
            ? "highlight-success"
            : matchPercent >= 40
              ? "highlight-warning"
              : "highlight-neutral";

        return (
          <Card
            key={application.id}
            className={`group relative flex h-full flex-col overflow-hidden border bg-background p-0 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg ${
              application.jobseeker.highlighted ? "featured-border" : ""
            }`}
          >
            {/* Subtle Radial Glow */}
            <div
              style={{
                background: `radial-gradient(circle, ${hsl(status.color, 0.2)} 0%, transparent 65%)`,
              }}
              className="pointer-events-none absolute -bottom-16 -right-12 size-44 rounded-full blur-3xl"
            />

            {/* Decorative Watermark Icon */}
            <StatusIcon
              aria-hidden="true"
              style={{ color: hsl(status.color, 0.07) }}
              className="pointer-events-none absolute -bottom-4 -right-4 size-24 transition-transform duration-300 group-hover:scale-110 sm:size-28"
            />

            <CardContent className="relative z-10 flex h-full min-w-0 flex-col gap-3 p-3.5 sm:p-4">
              {/* Top Row: Status + Skill Match Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant="outline"
                  className={`w-fit border text-[10px] font-semibold ${status.className}`}
                >
                  <StatusIcon className="size-3" />
                  {status.label}
                </Badge>

                <Badge
                  variant="outline"
                  className={`w-fit gap-1 border text-[10px] font-semibold ${matchClass}`}
                >
                  <Sparkles className="size-3" />
                  {totalRequired > 0
                    ? `${matchedCount}/${totalRequired} Match (${matchPercent}%)`
                    : "No Skills Req."}
                </Badge>
              </div>

              {/* Candidate Identity */}
              <div className="flex min-w-0 items-center gap-3">
                <InitialsAvatar name={fullName} src={application.jobseeker.profilePictureUrl} size="m" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="truncate text-sm font-bold leading-tight text-foreground transition-colors group-hover:text-primary sm:text-base">
                      {fullName}
                    </h2>
                    {application.jobseeker.featured && <FeaturedBadge className="shrink-0" />}
                  </div>
                  <p className="truncate text-xs text-muted-foreground">
                    {application.jobseeker.headline || "Candidate"}
                  </p>
                </div>
              </div>

              {/* Applying For Role Box */}
              <div className="flex items-center gap-2.5 rounded-lg border bg-card/60 p-2.5">
                <div
                  style={boxClr}
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg border"
                >
                  <BriefcaseBusiness className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                    Applying For
                  </p>
                  <p className="line-clamp-1 text-xs font-bold text-foreground sm:text-sm">
                    {application.jobPost.title}
                  </p>
                </div>
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  className="size-7 shrink-0 text-muted-foreground hover:text-primary"
                >
                  <Link
                    href={`/jobs/${application.jobPost.companySlug}/${application.jobPost.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View job details for ${application.jobPost.title}`}
                    title="View Job Details"
                  >
                    <ExternalLink className="size-3.5" />
                  </Link>
                </Button>
              </div>

              {/* Candidate Skills: 2 on mobile, up to 4 on desktop */}
              <div className="space-y-1.5">
                <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  Candidate Skills ({skills.length})
                </p>
                {skills.length > 0 ? (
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
                ) : (
                  <p className="text-xs text-muted-foreground">No skills listed</p>
                )}
              </div>

              {/* Applied Date */}
              <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <CalendarDays className="size-3 shrink-0" />
                <span>
                  Applied on{" "}
                  <span className="font-semibold text-foreground">
                    {application.appliedAt
                      ? format(new Date(application.appliedAt), "dd MMM yyyy")
                      : "-"}
                  </span>
                </span>
              </span>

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
                        Application rejected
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

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-9 flex-1 gap-1.5 text-xs font-semibold"
                  >
                    <Link href={`/profile/${application.jobseeker.id}`}>
                      <User className="size-3.5 shrink-0" />
                      <span className="truncate">View Profile</span>
                    </Link>
                  </Button>
                  <div className="min-w-0 flex-1">
                    <ApplicantsStatusUpdate id={application.id} status={application.status} />
                  </div>
                </div>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="h-9 w-full gap-1.5 text-xs font-semibold highlight-brand border"
                >
                  <Link
                    href={`mailto:${application.jobseeker.email}`}
                    title={`Send email to ${application.jobseeker.email}`}
                  >
                    <Mail className="size-3.5 shrink-0" />
                    <span>Send Mail</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

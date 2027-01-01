"use client";

import { FeaturedBadge } from "@/common/components/featured-badge";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent } from "@/common/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/common/components/ui/carousel";
import { Skeleton } from "@/common/components/ui/skeleton";
import { getPlainText } from "@/common/utils/html";
import { format } from "date-fns";
import { ArrowRight, BriefcaseBusiness, CalendarDays } from "lucide-react";
import Link from "next/link";
import { useGetPublicCompanyJobs } from "../hooks/useCompany";

type Props = {
  slug: string;
  companyName: string;
  className?: string;
};

export default function CompanyPublicJobsCarousel({ slug, companyName, className }: Props) {
  const { data: jobs, isLoading } = useGetPublicCompanyJobs(slug);

  return (
    <section
      className={`flex flex-col gap-4 rounded-xl border bg-background p-4 shadow-sm sm:p-6 ${className ?? ""}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
            <BriefcaseBusiness className="size-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold leading-tight">
              Open Positions at {companyName}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isLoading
                ? "Loading active openings..."
                : `Top ${jobs?.length ?? 0} active ${jobs?.length === 1 ? "job" : "jobs"}`}
            </p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      ) : !jobs || jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-card/40 py-10 text-center">
          <BriefcaseBusiness className="size-8 text-muted-foreground" />
          <p className="text-sm font-semibold text-foreground">No active openings right now</p>
          <p className="text-xs text-muted-foreground">
            Check back later for new opportunities at {companyName}.
          </p>
        </div>
      ) : (
        <div className="relative">
          <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
            <CarouselContent className="-ml-3">
              {jobs.map((job) => (
                <CarouselItem
                  key={job.id}
                  className="pl-3 basis-[85%] sm:basis-1/2 lg:basis-1/3"
                >
                  <Card className="group flex h-full flex-col border bg-card/50 p-0 shadow-xs transition-all duration-200 hover:border-primary/40 hover:bg-card hover:shadow-md">
                    <CardContent className="flex h-full flex-col gap-3 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge
                            variant="outline"
                            className="highlight-success border text-[10px] font-semibold"
                          >
                            ACTIVE
                          </Badge>
                          {job.earlyAccess && (
                            <FeaturedBadge label="Early Access" className="px-2 py-0 text-[10px]" />
                          )}
                        </div>
                        {job.publishedOn && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                            <CalendarDays className="size-3" />
                            {format(new Date(job.publishedOn), "dd MMM yy")}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="line-clamp-2 text-base font-bold leading-snug text-foreground">
                          {job.title}
                        </h3>
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {getPlainText(job.description)}
                        </p>
                      </div>

                      {job.skills && job.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {job.skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill.id}
                              className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
                            >
                              {skill.name}
                            </span>
                          ))}
                          {job.skills.length > 3 && (
                            <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                              +{job.skills.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="mt-auto pt-2">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="w-full justify-between text-xs font-semibold group-hover:border-primary/40"
                        >
                          <Link href={`/jobs/${slug}/${job.id}`}>
                            <span>View Job</span>
                            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      )}
    </section>
  );
}

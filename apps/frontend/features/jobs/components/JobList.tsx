"use client";

import { Skeleton } from "@/common/components/ui/skeleton";
import { BriefcaseBusiness } from "lucide-react";
import { JobsResponse } from "../types/jobs.types";
import JobCard from "./JobCard";

interface JobListProps {
  jobs: JobsResponse[];
  isLoading: boolean;
}

export default function JobList({ jobs, isLoading }: JobListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-2.5 p-2.5 sm:gap-4 sm:p-4 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-xl sm:h-48" />
        ))}
      </div>
    );
  }

  if (!jobs.length) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-10 text-center">
        <BriefcaseBusiness className="size-9 text-muted-foreground" />
        <p className="text-sm font-semibold text-foreground">No jobs found</p>
        <p className="text-xs text-muted-foreground">
          Try adjusting your search keywords or skill filters.
        </p>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-2 gap-2.5 p-2.5 sm:gap-4 sm:p-4 lg:grid-cols-3 xl:grid-cols-4">
      {jobs.map((job) => (
        <JobCard key={job.id} data={job} />
      ))}
    </section>
  );
}

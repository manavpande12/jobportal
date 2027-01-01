"use client";

import { Skeleton } from "@/common/components/ui/skeleton";
import { BriefcaseBusiness } from "lucide-react";
import { JobPostResponse } from "../types/jobpost.types";
import JobPostCard from "./JobPostCard";

type Props = {
  data: JobPostResponse[];
  isLoading: boolean;
};

export default function JobPostList({ data, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-48 rounded-xl sm:h-56" />
        ))}
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border bg-background p-10 text-center">
        <BriefcaseBusiness className="size-9 text-muted-foreground" />
        <p className="text-sm font-semibold text-foreground">No job posts found</p>
        <p className="text-xs text-muted-foreground">
          Try adjusting your filters or create a new job posting.
        </p>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {data.map((job) => (
        <JobPostCard key={job.id} data={job} />
      ))}
    </section>
  );
}

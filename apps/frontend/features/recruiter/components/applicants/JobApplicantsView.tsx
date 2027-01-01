"use client";

import { useState } from "react";
import { useGetApplicationsForJob } from "@/features/application/hooks/useApplication";
import { useGetJobPostById } from "@/features/jobpost/hooks/useJobPost";
import { ApplicantsList } from "./ApplicantsList";
import ApplicantsPagination from "./ApplicantsPagination";
import { ApplicantsGuideDialog } from "./guide/ApplicantsGuideDialog";
import { BriefcaseBusiness } from "lucide-react";

type Props = {
  postId: string;
};

export default function JobApplicantsView({ postId }: Props) {
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(8);

  const { data: jobPost } = useGetJobPostById(postId);
  const { data: applications, isLoading } = useGetApplicationsForJob(postId, {
    page,
    size,
  });

  const handleSizeChange = (value: number) => {
    setSize(value);
    setPage(0);
  };

  return (
    <div className="flex flex-1 flex-col gap-3 lg:h-full lg:min-h-0 lg:overflow-hidden">
      {/* Header Banner */}
      <div className="flex shrink-0 items-center gap-3 rounded-xl border bg-background p-4 shadow-sm">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl highlight-brand">
          <BriefcaseBusiness className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            Applicants For
          </p>
          <h1 className="truncate text-lg font-bold leading-tight text-foreground sm:text-xl">
            {jobPost?.title ?? "Job Post"}
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border bg-card px-3 py-1 text-xs font-semibold text-foreground">
            {applications?.totalElements ?? 0} total
          </span>
          <ApplicantsGuideDialog autoOpen={false} triggerClassName="h-8 px-2.5" />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:overflow-y-auto lg:pr-1">
        <ApplicantsList data={applications?.content ?? []} loading={isLoading} />
      </div>

      <div className="shrink-0">
        <ApplicantsPagination
          page={page}
          totalPages={applications?.totalPages ?? 0}
          totalElements={applications?.totalElements ?? 0}
          size={size}
          onPageChange={setPage}
          onSizeChange={handleSizeChange}
        />
      </div>
    </div>
  );
}

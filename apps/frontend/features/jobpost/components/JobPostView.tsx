"use client";

import { useState } from "react";
import { useDebounce } from "@/common/hooks/useDebounce";
import { useGetCompany } from "@/features/company/hooks/useCompany";
import JobPostFilter from "./JobPostFilter";
import { useGetJobPosts } from "../hooks/useJobPost";
import { JobPostFilterRequest, SortDirection } from "../types/jobpost.types";
import JobPostList from "./JobPostList";
import JobPostPagination from "./JobPostPagination";

export default function JobPostView() {
  const { data: company } = useGetCompany();
  const isCompanyAdmin = Boolean(company?.companyAdmin);

  const [filter, setFilter] = useState<JobPostFilterRequest>({
    sortBy: "createdAt",
    direction: SortDirection.DESC,
  });
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(8);
  const debouncedSearch = useDebounce(filter.search, 400);

  const { data, isLoading } = useGetJobPosts({
    page,
    size,
    direction: filter.direction,
    sortBy: filter.sortBy,
    status: filter.status,
    search: debouncedSearch || undefined,
    recruiterName: isCompanyAdmin ? filter.recruiterName || undefined : undefined,
  });

  const handleSizeChange = (newSize: number) => {
    setSize(newSize);
    setPage(0);
  };

  return (
    <div className="flex flex-1 flex-col gap-3 lg:h-full lg:min-h-0 lg:overflow-hidden">
      <div className="shrink-0">
        <JobPostFilter
          filter={filter}
          isCompanyAdmin={isCompanyAdmin}
          setFilter={(value) => {
            setFilter(value);
            setPage(0);
          }}
        />
      </div>
      <div className="min-h-0 flex-1 lg:overflow-y-auto lg:pr-1">
        <JobPostList data={data?.content ?? []} isLoading={isLoading} />
      </div>

      <div className="shrink-0">
        <JobPostPagination
          page={data?.number ?? page}
          size={size}
          totalPages={data?.totalPages ?? 1}
          totalElements={data?.totalElements ?? 0}
          onPageChange={setPage}
          onSizeChange={handleSizeChange}
        />
      </div>
    </div>
  );
}

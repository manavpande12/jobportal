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
    <div className="flex min-h-[calc(100vh-7rem)] flex-col gap-3">
      <JobPostFilter
        filter={filter}
        isCompanyAdmin={isCompanyAdmin}
        setFilter={(value) => {
          setFilter(value);
          setPage(0);
        }}
      />
      <div className="flex flex-1 flex-col">
        <JobPostList data={data?.content ?? []} isLoading={isLoading} />
      </div>

      <div className="mt-auto">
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

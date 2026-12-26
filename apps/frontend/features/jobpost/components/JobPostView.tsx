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
  const debouncedSearch = useDebounce(filter.search, 400);

  const { data, isLoading } = useGetJobPosts({
    page,
    size: 5,
    direction: filter.direction,
    sortBy: filter.sortBy,
    status: filter.status,
    search: debouncedSearch || undefined,
    recruiterName: isCompanyAdmin ? filter.recruiterName || undefined : undefined,
  });

  return (
    <div>
      <JobPostFilter
        filter={filter}
        isCompanyAdmin={isCompanyAdmin}
        setFilter={(value) => {
          setFilter(value);
          setPage(0);
        }}
      />
      <JobPostList data={data?.content ?? []} isLoading={isLoading} />

      {data && (
        <JobPostPagination
          page={data.number}
          totalPages={data.totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}

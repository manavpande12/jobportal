"use client";

import { useState } from "react";
import { useGetSearchJobs } from "../hooks/useJobs";
import JobsSearch from "./JobsSearch";
import JobList from "./JobList";
import JobsPagination from "./JobsPagination";

export interface JobSearchFilters {
  title: string;
  skillIds: number[];
}

export default function JobsView() {
  const [filters, setFilters] = useState<JobSearchFilters>({
    title: "",
    skillIds: [],
  });
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(8);

  const { data, isLoading } = useGetSearchJobs({
    page,
    size,
    skillIds: filters.skillIds,
    title: filters.title,
  });

  const handleSizeChange = (newSize: number) => {
    setSize(newSize);
    setPage(0);
  };

  return (
    <div className="flex min-h-[88vh] flex-col gap-2 rounded-xl border bg-background">
      <JobsSearch
        onSearch={(value) => {
          setFilters(value);
          setPage(0);
        }}
        isLoading={isLoading}
      />

      <div className="flex flex-1 flex-col">
        <JobList jobs={data?.content ?? []} isLoading={isLoading} />
      </div>

      <JobsPagination
        page={data?.number ?? page}
        size={size}
        totalPages={data?.totalPages ?? 1}
        totalElements={data?.totalElements ?? 0}
        onPageChange={setPage}
        onSizeChange={handleSizeChange}
      />
    </div>
  );
}

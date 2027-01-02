"use client";

import { useState } from "react";
import { useGetAllCompanies } from "../../hooks/useAdmin";
import { CompanyFilterRequest } from "../../types/admin.types";
import { useDebounce } from "@/common/hooks/useDebounce";
import CompanyStats from "./CompanyStats";
import { CompanyFilter } from "./CompanyFilter";
import CompanyCard from "./CompanyCard";
import CompanyPagination from "./CompanyPagination";

export default function ManageCompanies() {
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(8);
  const [filter, setFilter] = useState<CompanyFilterRequest>({});
  const debouncedSearch = useDebounce(filter.search, 500);

  const handleClear = () => {
    setPage(0);
    setFilter({});
  };

  const handleSizeChange = (value: number) => {
    setSize(value);
    setPage(0);
  };

  const { data, isLoading } = useGetAllCompanies(
    { ...filter, search: debouncedSearch || undefined },
    { page, size, sort: "createdAt,desc" }
  );

  return (
    <div className="flex flex-1 flex-col gap-3 lg:h-full lg:min-h-0 lg:overflow-hidden">
      <div className="shrink-0 space-y-3">
        <CompanyStats
          onFilterSelect={({ status, deleted }) => {
            setPage(0);
            setFilter((prev) => ({ ...prev, status, deleted }));
          }}
        />
        <CompanyFilter filter={filter} onFilterChange={setFilter} onClear={handleClear} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col lg:overflow-y-auto lg:pr-1">
        <CompanyCard data={data?.content ?? []} loading={isLoading} />
      </div>
      <div className="shrink-0">
        <CompanyPagination
          page={page}
          totalPages={data?.totalPages ?? 0}
          totalElements={data?.totalElements ?? 0}
          size={size}
          onPageChange={setPage}
          onSizeChange={handleSizeChange}
        />
      </div>
    </div>
  );
}

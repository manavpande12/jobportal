"use client";
import { useState } from "react";
import { useGetAllUsers } from "../../hooks/useAdmin";
import UserStats from "./UserStats";
import { UserFilterRequest } from "../../types/admin.types";
import { useDebounce } from "@/common/hooks/useDebounce";
import { UserFilter } from "./UserFilter";
import UserPagination from "./UserPagination";
import UserCard from "./UserCard";

export default function ManageUsers() {
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(5);
  const [filter, setFilter] = useState<UserFilterRequest>({});
  const debouncedSearch = useDebounce(filter.search, 500);
  const handleClear = () => {
    console.log(data);
    setPage(0);
    setFilter({});
  };
  const handleSizeChange = (value: number) => {
    setSize(value);
    setPage(0);
  };
  const { data, isLoading } = useGetAllUsers({ ...filter, search: debouncedSearch || undefined }, { page, size, sort: "createdAt,desc" });
  return (
    <div className="flex flex-1 flex-col gap-3 lg:h-full lg:min-h-0 lg:overflow-hidden">
      <div className="shrink-0 space-y-3">
        <UserStats />
        <UserFilter filter={filter} onFilterChange={setFilter} onClear={handleClear} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col lg:overflow-y-auto lg:pr-1">
        <UserCard data={data?.content ?? []} loading={isLoading} />
      </div>
      <div className="shrink-0">
        <UserPagination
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

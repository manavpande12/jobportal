"use client";

import { Search } from "lucide-react";
import { Input } from "@/common/components/ui/input";
import { Button } from "@/common/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/common/components/ui/select";
import { CompanyFilterRequest } from "../../types/admin.types";
import { CompanyStatus } from "@/features/company/types/company";
import { Dispatch, SetStateAction } from "react";

const COMPANY_STATUSES: CompanyStatus[] = ["PENDING", "ACTIVE", "REJECTED", "SUSPENDED"];

type Props = {
  filter: CompanyFilterRequest;
  onFilterChange: Dispatch<SetStateAction<CompanyFilterRequest>>;
  onClear: () => void;
};

export function CompanyFilter({ filter, onFilterChange, onClear }: Props) {
  const hasFilter =
    Boolean(filter.search) || filter.status !== undefined || filter.deleted !== undefined;

  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-background p-3 sm:flex-row sm:items-center">
      {/* Search */}
      <div className="relative min-w-0 flex-1 h-10">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={filter.search ?? ""}
          onChange={(e) => onFilterChange((prev) => ({ ...prev, search: e.target.value }))}
          placeholder="Search by company name, industry, domain..."
          className="h-full pl-10"
        />
      </div>

      {/* Status Filter */}
      <Select
        value={filter.status ?? "ALL"}
        onValueChange={(value) =>
          onFilterChange((prev) => ({
            ...prev,
            status: value === "ALL" ? undefined : (value as CompanyStatus),
          }))
        }
      >
        <SelectTrigger className="h-10! w-full sm:w-44">
          <SelectValue placeholder="All Statuses" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="ALL">All Statuses</SelectItem>
          {COMPANY_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {status}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Deleted Filter */}
      <Select
        value={filter.deleted === undefined ? "ALL" : filter.deleted ? "DELETED" : "ACTIVE"}
        onValueChange={(value) =>
          onFilterChange((prev) => ({
            ...prev,
            deleted: value === "ALL" ? undefined : value === "DELETED",
          }))
        }
      >
        <SelectTrigger className="h-10! w-full sm:w-40">
          <SelectValue placeholder="All Companies" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="ALL">All Companies</SelectItem>
          <SelectItem value="ACTIVE">Not Deleted</SelectItem>
          <SelectItem value="DELETED">Deleted</SelectItem>
        </SelectContent>
      </Select>

      {/* Clear */}
      <Button
        type="button"
        variant="default"
        className="h-10 shrink-0 bg-card px-5 text-foreground"
        disabled={!hasFilter}
        onClick={onClear}
      >
        Clear
      </Button>
    </div>
  );
}

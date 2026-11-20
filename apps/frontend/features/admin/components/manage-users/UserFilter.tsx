"use client";

import { Search } from "lucide-react";
import { Input } from "@/common/components/ui/input";
import { Button } from "@/common/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/common/components/ui/select";
import { UserFilterRequest } from "../../types/admin.types";
import { FormatRoleLabel, RoleType } from "@/common/types/role.types";
import { Dispatch, SetStateAction } from "react";

type Props = {
  filter: UserFilterRequest;
  onFilterChange: Dispatch<SetStateAction<UserFilterRequest>>;
  onClear: () => void;
};

export function UserFilter({ filter, onFilterChange, onClear }: Props) {
  const hasFilter = filter.search !== "" || filter.deleted !== undefined || filter.role !== undefined;

  return (
    <div className="flex flex-col gap-2 rounded-xl border bg-background p-3 sm:flex-row sm:items-center">
      {/* Search */}
      <div className="relative min-w-0 flex-1 h-10">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={filter.search ?? ""}
          onChange={(e) => onFilterChange((prev) => ({ ...prev, search: e.target.value }))}
          placeholder="Search by name, email..."
          className="h-full pl-10"
        />
      </div>

      <div className="flex gap-2">
        {/* Role */}
        <Select
          value={filter.role ?? "ALL"}
          onValueChange={(value) => onFilterChange((prev) => ({ ...prev, role: value === "ALL" ? undefined : (value as RoleType) }))}
        >
          <SelectTrigger className="h-10! w-full sm:w-44">
            <SelectValue placeholder="All Role" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="ALL">All Role</SelectItem>
            {Object.entries(RoleType).map(([key, role]) => {
              return (
                <SelectItem key={key} value={role}>
                  {FormatRoleLabel(role)}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
        <Select
          value={filter.deleted === undefined ? "ALL" : filter.deleted ? "DELETED" : "ACTIVE"}
          onValueChange={(value) => onFilterChange((prev) => ({ ...prev, deleted: value === "ALL" ? undefined : value === "DELETED" }))}
        >
          <SelectTrigger className="h-10 w-full sm:w-36">
            <SelectValue placeholder="Deleted Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All Users</SelectItem>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="DELETED">Deleted</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear */}
      <Button type="button" variant="default" className="h-10 shrink-0 bg-card px-5 text-foreground" disabled={!hasFilter} onClick={onClear}>
        Clear
      </Button>
    </div>
  );
}

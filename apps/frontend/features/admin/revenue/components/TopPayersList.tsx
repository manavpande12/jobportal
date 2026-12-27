"use client";

import { useMemo } from "react";
import { Crown } from "lucide-react";
import { DataTable } from "@/common/components/data-table";
import { Card } from "@/common/components/ui/card";
import { PageResponse } from "@/common/types/api.types";
import { RevenueCurrency, TopPayerResponse } from "../types/revenue.types";
import { createTopPayerColumns } from "./columns";

type Props = {
  data?: PageResponse<TopPayerResponse>;
  currency: RevenueCurrency;
  isLoading: boolean;
  page: number;
  size: number;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
};

export function TopPayersList({ data, currency, isLoading, page, size, onPageChange, onSizeChange }: Props) {
  const columns = useMemo(() => createTopPayerColumns(page, size, currency), [page, size, currency]);

  return (
    <Card className="flex flex-1 flex-col gap-3 rounded-2xl bg-background! p-5 min-h-60">
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <Crown className="size-4 text-primary" />
          <div>
            <h2 className="text-sm font-semibold">Top Paying Users</h2>
            <p className="text-xs text-muted-foreground">
              Combined total converted to {currency}, including gateway fees &amp; tax
            </p>
          </div>
        </div>
        {data && <span className="text-xs text-muted-foreground">{data.totalElements} users</span>}
      </div>

      <DataTable
        columns={columns}
        data={data?.content ?? []}
        rowKey={(row) => row.userId}
        isLoading={isLoading}
        emptyMessage="No successful payments recorded yet."
        pagination={{
          page,
          size,
          totalPages: data?.totalPages ?? 0,
          totalElements: data?.totalElements ?? 0,
          itemLabel: "users",
          onPageChange,
          onSizeChange: (nextSize) => {
            onSizeChange(nextSize);
            onPageChange(0);
          },
        }}
      />
    </Card>
  );
}

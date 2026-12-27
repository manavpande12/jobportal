"use client";

import { ReactNode } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/common/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/common/components/ui/select";
import { Skeleton } from "@/common/components/ui/skeleton";
import { cn } from "@/common/lib/utils";

export type DataTableColumn<T> = {
  key: string;
  header: string;
  align?: "left" | "right" | "center";
  className?: string;
  render: (row: T, index: number) => ReactNode;
};

type PaginationProps = {
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
  itemLabel?: string;
  pageSizes?: number[];
  onPageChange: (page: number) => void;
  onSizeChange?: (size: number) => void;
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  isLoading?: boolean;
  emptyMessage?: string;
  skeletonRows?: number;
  pagination?: PaginationProps;
  className?: string;
};

export function DataTable<T>({
  columns,
  data,
  rowKey,
  isLoading = false,
  emptyMessage = "No records found.",
  skeletonRows = 5,
  pagination,
  className,
}: DataTableProps<T>) {
  const alignClass = (align?: "left" | "right" | "center") =>
    align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";

  const start = pagination && pagination.totalElements > 0 ? pagination.page * pagination.size + 1 : 0;
  const end = pagination ? Math.min((pagination.page + 1) * pagination.size, pagination.totalElements) : 0;
  const pageSizes = pagination?.pageSizes ?? [5, 10, 20, 50];

  return (
    <div className={cn("flex flex-1 flex-col min-h-0", className)}>
      <div className="flex-1 overflow-x-auto">
        {isLoading ? (
          <div className="space-y-2 py-2">
            {Array.from({ length: skeletonRows }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        ) : data.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">{emptyMessage}</p>
        ) : (
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b text-muted-foreground">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn("py-2.5 px-2 font-medium whitespace-nowrap", alignClass(col.align), col.className)}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.map((row, index) => (
                <tr key={rowKey(row)} className="hover:bg-muted/40 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className={cn("py-2.5 px-2", alignClass(col.align), col.className)}>
                      {col.render(row, index)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {pagination && pagination.totalElements > 0 && (
        <div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-3 border-t pt-3 text-xs text-muted-foreground shrink-0">
          <p>
            Showing <span className="font-medium text-foreground">{start}</span> to{" "}
            <span className="font-medium text-foreground">{end}</span> of{" "}
            <span className="font-medium text-foreground">{pagination.totalElements}</span>{" "}
            {pagination.itemLabel ?? "records"}
          </p>

          <div className="flex items-center gap-2">
            {pagination.onSizeChange && (
              <Select value={String(pagination.size)} onValueChange={(v) => pagination.onSizeChange!(Number(v))}>
                <SelectTrigger className="h-8 w-16 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {pageSizes.map((val) => (
                    <SelectItem key={val} value={String(val)} className="text-xs">
                      {val}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {pagination.totalPages > 1 && (
              <Pagination className="mx-0 w-auto">
                <PaginationContent className="gap-1">
                  <PaginationItem>
                    <PaginationPrevious
                      aria-label="Previous page"
                      onClick={() => pagination.page > 0 && pagination.onPageChange(pagination.page - 1)}
                      className="size-8 cursor-pointer rounded-md border bg-background p-0 [&>span]:hidden"
                    />
                  </PaginationItem>

                  {Array.from({ length: pagination.totalPages }).map((_, i) => (
                    <PaginationItem key={i}>
                      <PaginationLink
                        isActive={pagination.page === i}
                        onClick={() => pagination.onPageChange(i)}
                        className={cn(
                          "size-8 cursor-pointer rounded-md p-0 text-xs",
                          pagination.page === i && "bg-primary text-primary-foreground"
                        )}
                      >
                        {i + 1}
                      </PaginationLink>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      aria-label="Next page"
                      onClick={() =>
                        pagination.page < pagination.totalPages - 1 && pagination.onPageChange(pagination.page + 1)
                      }
                      className="size-8 cursor-pointer rounded-md border bg-background p-0 [&>span]:hidden"
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

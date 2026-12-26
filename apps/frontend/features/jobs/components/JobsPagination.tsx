"use client";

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

const PAGE_SIZES = [8, 12, 20, 40];

type Props = {
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
};

export default function JobsPagination({
  page,
  size,
  totalPages,
  totalElements,
  onPageChange,
  onSizeChange,
}: Props) {
  const safeTotalPages = Math.max(totalPages, 1);
  const start = totalElements === 0 ? 0 : page * size + 1;
  const end = Math.min((page + 1) * size, totalElements);

  return (
    <div className="mt-auto flex flex-col items-center justify-between gap-3 border-t bg-background px-4 py-3 sm:flex-row sm:px-5 sm:py-4 rounded-b-xl">
      {/* Result Count */}
      <p className="shrink-0 text-xs text-muted-foreground sm:text-sm">
        Showing <span className="font-medium text-foreground">{start}</span> to{" "}
        <span className="font-medium text-foreground">{end}</span> of{" "}
        <span className="font-medium text-foreground">{totalElements}</span> jobs
      </p>

      {/* Page Size + Pagination Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Per page</span>
          <Select value={String(size)} onValueChange={(value) => onSizeChange(Number(value))}>
            <SelectTrigger className="h-9 w-18">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((value) => (
                <SelectItem key={value} value={String(value)}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Pagination className="mx-0 w-auto">
          <PaginationContent className="gap-1">
            <PaginationItem>
              <PaginationPrevious
                aria-label="Previous page"
                onClick={() => page > 0 && onPageChange(page - 1)}
                className="size-9 cursor-pointer rounded-md border bg-background p-0 [&>span]:hidden"
              />
            </PaginationItem>

            {Array.from({ length: safeTotalPages }).map((_, index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  isActive={page === index}
                  onClick={() => onPageChange(index)}
                  className={
                    page === index
                      ? "size-9 cursor-pointer rounded-md bg-primary! p-0 text-primary-foreground! hover:text-white!"
                      : "size-9 cursor-pointer rounded-md p-0"
                  }
                >
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                aria-label="Next page"
                onClick={() => page < safeTotalPages - 1 && onPageChange(page + 1)}
                className="size-9 cursor-pointer rounded-md border bg-background p-0 [&>span]:hidden"
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

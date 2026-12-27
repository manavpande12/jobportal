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

type Props = {
  page: number;
  totalPages: number;
  totalElements: number;
  size: number;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
};

export default function CompanyPagination({
  page,
  totalPages,
  totalElements,
  size,
  onPageChange,
  onSizeChange,
}: Props) {
  const PAGE_SIZES = [8, 12, 20, 40];
  if (totalElements === 0) return null;
  const start = page * size + 1;
  const end = Math.min((page + 1) * size, totalElements);

  return (
    <div className="mt-auto shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3 sm:px-5 sm:py-4">
      {/* Result Count */}
      <p className="shrink-0 text-xs text-muted-foreground sm:text-sm">
        Showing <span className="font-medium text-foreground">{start}</span> to{" "}
        <span className="font-medium text-foreground">{end}</span> of{" "}
        <span className="font-medium text-foreground">{totalElements}</span> companies
      </p>

      {/* Size + Pagination */}
      <div className="flex items-center gap-2">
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

        {totalPages > 1 && (
          <Pagination className="mx-0 w-auto">
            <PaginationContent className="gap-1">
              <PaginationItem>
                <PaginationPrevious
                  aria-label="Previous page"
                  onClick={() => page > 0 && onPageChange(page - 1)}
                  className="size-9 cursor-pointer rounded-md border bg-background p-0 [&>span]:hidden"
                />
              </PaginationItem>

              {Array.from({ length: totalPages }).map((_, index) => (
                <PaginationItem key={index}>
                  <PaginationLink
                    isActive={page === index}
                    onClick={() => onPageChange(index)}
                    className={
                      page === index
                        ? "size-9 cursor-pointer rounded-md bg-primary p-0 text-primary-foreground"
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
                  onClick={() => page < totalPages - 1 && onPageChange(page + 1)}
                  className="size-9 cursor-pointer rounded-md border bg-background p-0 [&>span]:hidden"
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </div>
  );
}

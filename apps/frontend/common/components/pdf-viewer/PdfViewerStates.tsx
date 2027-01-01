import { FileWarning } from "lucide-react";
import { Button } from "@/common/components/ui/button";
import { Skeleton } from "@/common/components/ui/skeleton";

export function PdfViewerSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center p-2 sm:p-4">
      <Skeleton className="h-full max-h-full aspect-210/297 max-w-full rounded-lg bg-card" />
    </div>
  );
}

export function PdfViewerError({ url }: { url: string }) {
  return (
    <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 p-6 text-center">
      <FileWarning className="size-8 text-muted-foreground" />
      <div className="space-y-1">
        <p className="text-sm font-semibold text-foreground">Unable to preview PDF</p>
        <p className="text-xs text-muted-foreground">
          Open the resume in a new tab to view or download it.
        </p>
      </div>
      <Button asChild variant="outline" size="sm">
        <a href={url} target="_blank" rel="noopener noreferrer">
          Open PDF
        </a>
      </Button>
    </div>
  );
}

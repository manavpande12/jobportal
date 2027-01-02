import { Card, CardContent } from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";

type Props = {
  count?: number;
};

export default function UserSkeleton({ count = 5 }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="overflow-hidden border bg-background p-0 shadow-sm">
          <CardContent className="flex w-full flex-col gap-3 p-4">
            {/* Avatar + Name + Badge */}
            <div className="flex w-full items-center gap-3">
              <Skeleton className="size-12 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-5 w-3/4 rounded-md" />
                <Skeleton className="h-4 w-20 rounded-full" />
              </div>
            </div>

            <Separator className="w-full" />

            {/* Email */}
            <div className="flex w-full items-center gap-2">
              <Skeleton className="size-9 shrink-0 rounded-lg" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-2.5 w-10 rounded" />
                <Skeleton className="h-4 w-4/5 rounded" />
              </div>
            </div>

            {/* Joined & Updated */}
            <div className="flex w-full gap-2">
              <div className="flex w-full items-center gap-2">
                <Skeleton className="size-9 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-2.5 w-12 rounded" />
                  <Skeleton className="h-4 w-16 rounded" />
                </div>
              </div>
              <div className="flex w-full items-center gap-2">
                <Skeleton className="size-9 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Skeleton className="h-2.5 w-14 rounded" />
                  <Skeleton className="h-4 w-16 rounded" />
                </div>
              </div>
            </div>

            <Separator className="w-full" />

            {/* Actions */}
            <div className="flex w-full flex-row gap-2">
              <Skeleton className="h-9 flex-2 rounded-md" />
              <Skeleton className="h-9 flex-1 rounded-md" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

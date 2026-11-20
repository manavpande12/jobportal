"use client";
import { useGetUser } from "@/common/hooks/useUser";
import ProfileSidebar from "./ProfileSidebar";
import { Skeleton } from "@/common/components/ui/skeleton";

export default function HomeDashboard() {
  const { data, isLoading, isError, error } = useGetUser();

  if (isLoading) {
    return <Skeleton className="h-full rounded-xl bg-background" />;
  }

  if (isError) {
    return (
      <div className="h-full rounded-xl bg-background  flex items-center justify-center">
        <span className="highlight-destructive">{error instanceof Error ? error.message : "Something went wrong."}</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-full rounded-xl bg-background flex items-center justify-center">
        <span className="highlight-brand">Profile not found.</span>
      </div>
    );
  }

  return <div className="flex flex-col xl:flex-row gap-6 min-w-0 h-fit xl:h-full">{data && <ProfileSidebar data={data} />}</div>;
}

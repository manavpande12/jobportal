"use client";
import { useGetUser } from "@/common/hooks/useUser";
import { Skeleton } from "@/common/components/ui/skeleton";
import ProfileSidebar from "./ProfileSidebar";
import AdminOverviewStats from "./AdminOverviewStats";
import PendingCompaniesWidget from "./PendingCompaniesWidget";
import AdminQuickActions from "./AdminQuickActions";

export default function HomeDashboard() {
  const { data, isLoading, isError, error } = useGetUser();

  if (isLoading) {
    return <Skeleton className="h-[calc(100vh-7rem)] w-full rounded-xl bg-background" />;
  }

  if (isError) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border bg-background">
        <span className="highlight-destructive text-sm">
          {error instanceof Error ? error.message : "Something went wrong."}
        </span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border bg-background">
        <span className="highlight-brand text-sm">Profile not found.</span>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-5 xl:min-h-[calc(100vh-7rem)] xl:flex-row xl:items-stretch">
      <div className="w-full shrink-0 xl:w-80">
        <ProfileSidebar data={data} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-5">
        <AdminOverviewStats />
        <PendingCompaniesWidget />
        <AdminQuickActions />
      </div>
    </div>
  );
}

"use client";

import StatCard, { StatCardSkeleton } from "@/common/components/stat-card";
import { Building2, Clock, Trash2, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGetCompanyStats, useGetUserStats } from "../../hooks/useAdmin";

export default function AdminOverviewStats() {
  const router = useRouter();
  const { data: userStats, isLoading: loadingUsers } = useGetUserStats();
  const { data: companyStats, isLoading: loadingCompanies } = useGetCompanyStats();

  if (loadingUsers || loadingCompanies) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const pendingCount = companyStats?.pendingCompanies ?? 0;
  const totalDeleted = (userStats?.deletedUsers ?? 0) + (companyStats?.deletedCompanies ?? 0);

  const cards = [
    {
      label: "Total Users",
      value: userStats?.totalUsers ?? 0,
      hint: `${userStats?.jobseekers ?? 0} seekers • ${userStats?.recruiters ?? 0} recruiters`,
      Icon: Users,
      iconClass: "highlight-brand",
      onClick: () => router.push("/admin/users"),
    },
    {
      label: "Total Companies",
      value: companyStats?.totalCompanies ?? 0,
      hint: `${companyStats?.activeCompanies ?? 0} active verified`,
      Icon: Building2,
      iconClass: "highlight-success",
      onClick: () => router.push("/admin/companies"),
    },
    {
      label: "Pending Approvals",
      value: pendingCount,
      hint: pendingCount > 0 ? "Needs verification" : "All caught up",
      Icon: Clock,
      iconClass: pendingCount > 0 ? "highlight-warning" : "highlight-success",
      onClick: () => router.push("/admin/companies"),
    },
    {
      label: "Deleted Records",
      value: totalDeleted,
      hint: `${userStats?.deletedUsers ?? 0} users • ${companyStats?.deletedCompanies ?? 0} companies`,
      Icon: Trash2,
      iconClass: "highlight-destructive",
      onClick: () => router.push("/admin/companies"),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

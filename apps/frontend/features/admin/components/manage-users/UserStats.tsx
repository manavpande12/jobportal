"use client";

import StatCard, { StatCardSkeleton } from "@/common/components/stat-card";
import { useGetUserStats } from "../../hooks/useAdmin";
import { BriefcaseBusiness, ShieldCheck, UserRound, Users, UserX } from "lucide-react";

export default function UserStats() {
  const { data, isLoading } = useGetUserStats();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const cards = [
    {
      label: "Total Users",
      value: data?.totalUsers ?? 0,
      hint: "Registered accounts",
      Icon: Users,
      iconClass: "highlight-brand",
    },
    {
      label: "Job Seekers",
      value: data?.jobseekers ?? 0,
      hint: "Active candidates",
      Icon: UserRound,
      iconClass: "highlight-success",
    },
    {
      label: "Recruiters",
      value: data?.recruiters ?? 0,
      hint: "Hiring accounts",
      Icon: BriefcaseBusiness,
      iconClass: "highlight-brand",
    },
    {
      label: "Admins",
      value: data?.admins ?? 0,
      hint: "Platform admins",
      Icon: ShieldCheck,
      iconClass: "highlight-warning",
    },
    {
      label: "Deleted Users",
      value: data?.deletedUsers ?? 0,
      hint: "Soft-deleted accounts",
      Icon: UserX,
      iconClass: "highlight-destructive",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {cards.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

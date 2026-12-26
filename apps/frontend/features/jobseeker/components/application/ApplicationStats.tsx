"use client";

import StatCard, { StatCardSkeleton } from "@/common/components/stat-card";
import { hsl } from "@/common/constants/color";
import {
  APPLICATION_STATUS_CONFIG,
  ApplicationStatus,
} from "@/features/application/types/application.types";
import { useGetJobSeekerApplicationStatusCount } from "@/features/application/hooks/useApplication";

const APPLICATION_STATS = [
  ApplicationStatus.APPLIED,
  ApplicationStatus.UNDER_REVIEW,
  ApplicationStatus.SHORTLISTED,
  ApplicationStatus.REJECTED,
  ApplicationStatus.HIRED,
];

export function ApplicationStats() {
  const { data: counts, isLoading } = useGetJobSeekerApplicationStatusCount();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {APPLICATION_STATS.map((statusKey) => {
        const status = APPLICATION_STATUS_CONFIG[statusKey];
        const value = counts?.[statusKey] ?? 0;

        return (
          <StatCard
            key={statusKey}
            label={status.label}
            value={value}
            Icon={status.icon}
            iconStyle={{
              backgroundColor: hsl(status.color, 0.12),
              color: hsl(status.color),
            }}
          />
        );
      })}
    </div>
  );
}

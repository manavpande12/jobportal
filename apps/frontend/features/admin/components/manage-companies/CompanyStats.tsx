"use client";

import StatCard, { StatCardSkeleton } from "@/common/components/stat-card";
import { Building2, CheckCircle2, Clock, ShieldAlert, Trash2 } from "lucide-react";
import { useGetCompanyStats } from "../../hooks/useAdmin";
import { CompanyStatus } from "@/features/company/types/company";

type Props = {
  onFilterSelect?: (filter: { status?: CompanyStatus; deleted?: boolean }) => void;
};

export default function CompanyStats({ onFilterSelect }: Props) {
  const { data, isLoading } = useGetCompanyStats();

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
      label: "Total Companies",
      value: data?.totalCompanies ?? 0,
      hint: "Active directory",
      Icon: Building2,
      iconClass: "highlight-brand",
      filter: { status: undefined as CompanyStatus | undefined, deleted: false as boolean | undefined },
    },
    {
      label: "Active",
      value: data?.activeCompanies ?? 0,
      hint: "Verified & hiring",
      Icon: CheckCircle2,
      iconClass: "highlight-success",
      filter: { status: "ACTIVE" as CompanyStatus, deleted: false },
    },
    {
      label: "Pending",
      value: data?.pendingCompanies ?? 0,
      hint: "Needs review",
      Icon: Clock,
      iconClass: "highlight-warning",
      filter: { status: "PENDING" as CompanyStatus, deleted: false },
    },
    {
      label: "Rejected / Suspended",
      value: (data?.rejectedCompanies ?? 0) + (data?.suspendedCompanies ?? 0),
      hint: `${data?.rejectedCompanies ?? 0} rejected • ${data?.suspendedCompanies ?? 0} suspended`,
      Icon: ShieldAlert,
      iconClass: "highlight-destructive",
      filter: { status: "REJECTED" as CompanyStatus, deleted: false },
    },
    {
      label: "Deleted",
      value: data?.deletedCompanies ?? 0,
      hint: "Click to view & restore",
      Icon: Trash2,
      iconClass: "highlight-neutral",
      filter: { status: undefined as CompanyStatus | undefined, deleted: true },
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {cards.map((stat) => (
        <StatCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          hint={stat.hint}
          Icon={stat.Icon}
          iconClass={stat.iconClass}
          onClick={() => onFilterSelect?.(stat.filter)}
        />
      ))}
    </div>
  );
}

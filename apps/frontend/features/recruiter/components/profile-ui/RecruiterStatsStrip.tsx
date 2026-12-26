"use client";

import StatCard from "@/common/components/stat-card";
import { useGetCompany, useGetCompanyRecruiters } from "@/features/company/hooks/useCompany";
import { useGetJobPosts } from "@/features/jobpost/hooks/useJobPost";
import { BriefcaseBusiness, CheckCircle2, FileEdit, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RecruiterStatsStrip() {
  const router = useRouter();
  const { data: company } = useGetCompany();
  const isCompanyAdmin = Boolean(company?.companyAdmin);

  const { data: activeJobs } = useGetJobPosts({ status: "ACTIVE", page: 0, size: 1 });
  const { data: draftJobs } = useGetJobPosts({ status: "DRAFT", page: 0, size: 1 });
  const { data: closedJobs } = useGetJobPosts({ status: "CLOSED", page: 0, size: 1 });
  const { data: recruiters } = useGetCompanyRecruiters(isCompanyAdmin);

  const onHoldCount = recruiters?.filter((r) => r.status === "ON_HOLD").length ?? 0;

  const stats = [
    {
      label: "Active Jobs",
      value: activeJobs?.totalElements ?? 0,
      hint: "Live postings",
      Icon: CheckCircle2,
      iconClass: "highlight-success",
      onClick: () => router.push("/recruiter/job-posts"),
    },
    {
      label: "Draft Jobs",
      value: draftJobs?.totalElements ?? 0,
      hint: "Unpublished",
      Icon: FileEdit,
      iconClass: "highlight-warning",
      onClick: () => router.push("/recruiter/job-posts"),
    },
    {
      label: "Closed Jobs",
      value: closedJobs?.totalElements ?? 0,
      hint: "Archived roles",
      Icon: BriefcaseBusiness,
      iconClass: "highlight-neutral",
      onClick: () => router.push("/recruiter/job-posts"),
    },
    ...(isCompanyAdmin
      ? [
          {
            label: "Team Recruiters",
            value: recruiters?.length ?? 0,
            hint: onHoldCount > 0 ? `${onHoldCount} waiting approval` : "All approved",
            Icon: Users,
            iconClass: onHoldCount > 0 ? "highlight-warning" : "highlight-brand",
            onClick: undefined,
          },
        ]
      : []),
  ];

  return (
    <div
      className={`grid grid-cols-2 gap-4 ${
        isCompanyAdmin ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

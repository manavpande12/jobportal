"use client";

import DashboardNav from "@/common/components/navbar/DashboardNav";
import { RoleType } from "@/common/types/role.types";

export default function JobSeekerNav() {
  return <DashboardNav role={RoleType.JOB_SEEKER} rootPath="/job-seeker" />;
}

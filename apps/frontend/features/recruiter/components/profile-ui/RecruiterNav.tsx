"use client";

import DashboardNav from "@/common/components/navbar/DashboardNav";
import { RoleType } from "@/common/types/role.types";

export default function RecruiterNav() {
  return <DashboardNav role={RoleType.RECRUITER} rootPath="/recruiter" />;
}

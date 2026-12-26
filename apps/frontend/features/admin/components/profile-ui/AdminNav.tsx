"use client";

import DashboardNav from "@/common/components/navbar/DashboardNav";
import { RoleType } from "@/common/types/role.types";

export default function AdminNav() {
  return <DashboardNav role={RoleType.ADMIN} rootPath="/admin" />;
}

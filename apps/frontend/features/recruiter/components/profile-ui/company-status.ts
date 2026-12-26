import { CompanyStatus } from "@/features/company/types/company";

export const companyStatusBadgeClass: Record<CompanyStatus, string> = {
  ACTIVE: "highlight-success border",
  PENDING: "highlight-warning border",
  REJECTED: "highlight-destructive border",
  SUSPENDED: "highlight-neutral border",
};

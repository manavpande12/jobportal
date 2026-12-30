import { RoleType } from "@/common/types/role.types";
import { CompanyStatus } from "@/features/company/types/company";

export type UserPageRequest = {
  page?: number;
  size?: number;
  sort?: string;
};

export type UserFilterRequest = {
  search?: string;
  role?: RoleType;
  deleted?: boolean;
};

export type UserStatResponse = {
  totalUsers: number;
  jobseekers: number;
  recruiters: number;
  admins: number;
  deletedUsers: number;
};

export type UserInfoResponse = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePictureUrl?: string | null;
  role: RoleType;
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
};

export type UserDeletionRequest = {
  deleted: boolean;
};

export type CompanyPageRequest = {
  page?: number;
  size?: number;
  sort?: string;
};

export type CompanyFilterRequest = {
  search?: string;
  status?: CompanyStatus;
  deleted?: boolean;
};

export type CompanyInfoResponse = {
  id: string;
  name: string;
  slug: string;
  headline: string;
  industry: string;
  domain: string;
  companySize: number;
  foundedYear: number;
  status: CompanyStatus;
  recruiterCount: number;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CompanyStatResponse = {
  totalCompanies: number;
  activeCompanies: number;
  pendingCompanies: number;
  rejectedCompanies: number;
  suspendedCompanies: number;
  deletedCompanies: number;
};

export type CompanyDeletionRequest = {
  deleted: boolean;
};

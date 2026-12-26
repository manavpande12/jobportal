import { api } from "@/common/lib/api";
import { ApiResponse, PageResponse } from "@/common/types/api.types";
import { CompanyRecruiterResponse, CompanyStatus } from "@/features/company/types/company";
import {
  CompanyDeletionRequest,
  CompanyFilterRequest,
  CompanyInfoResponse,
  CompanyPageRequest,
  CompanyStatResponse,
  UserDeletionRequest,
  UserFilterRequest,
  UserInfoResponse,
  UserPageRequest,
  UserStatResponse,
} from "../types/admin.types";

export const getAllUsers = async (filters?: UserFilterRequest, pagination?: UserPageRequest) => {
  const res = await api.get<ApiResponse<PageResponse<UserInfoResponse>>>("/admins/users", {
    params: { ...filters, ...pagination },
  });
  return res.data;
};

export const getUserStats = async () => {
  const res = await api.get<ApiResponse<UserStatResponse>>("/admins/stats");
  return res.data;
};

export const updateUserDeletionStatus = async (id: string, data: UserDeletionRequest) => {
  const res = await api.patch(`/admins/users/${id}/status`, data);
  return res.data;
};

export const getAllCompanies = async (
  filters?: CompanyFilterRequest,
  pagination?: CompanyPageRequest
) => {
  const res = await api.get<ApiResponse<PageResponse<CompanyInfoResponse>>>("/admins/companies", {
    params: { ...filters, ...pagination },
  });
  return res.data;
};

export const updateCompanyStatus = async (id: string, status: CompanyStatus) => {
  const res = await api.patch<ApiResponse<null>>(
    `/admins/companies/${id}/status`,
    JSON.stringify(status),
    { headers: { "Content-Type": "application/json" } }
  );
  return res.data;
};

export const updateCompanyDeletionStatus = async (id: string, data: CompanyDeletionRequest) => {
  const res = await api.patch<ApiResponse<null>>(`/admins/companies/${id}/delete`, data);
  return res.data;
};

export const getCompanyStats = async () => {
  const res = await api.get<ApiResponse<CompanyStatResponse>>("/admins/companies/stats");
  return res.data;
};

export const getAdminCompanyRecruiters = async (companyId: string) => {
  const res = await api.get<ApiResponse<CompanyRecruiterResponse[]>>(
    `/admins/companies/${companyId}/recruiters`
  );
  return res.data;
};

export const makeCompanyAdmin = async (companyId: string, recruiterUserId: string) => {
  const res = await api.patch<ApiResponse<null>>(
    `/admins/companies/${companyId}/recruiters/${recruiterUserId}/make-admin`
  );
  return res.data;
};

import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { JobsResponse } from "@/features/jobs/types/jobs.types";
import {
  CompanyPublicResponse,
  CompanyRecruiterResponse,
  CompanyResponse,
  CreateCompanyRequest,
  UpdateCompanyRequest,
} from "../types/company";

export const getCompany = async () => {
  const res = await api.get<ApiResponse<CompanyResponse>>("/companies/me");
  return res.data;
};

export const updateCompany = async (data: UpdateCompanyRequest) => {
  const res = await api.patch<ApiResponse<null>>("/companies/me", data);
  return res.data;
};

export const createCompany = async (data: CreateCompanyRequest) => {
  const res = await api.post<ApiResponse<null>>("/companies/me", data);
  return res.data;
};

export const searchCompanies = async (query: string) => {
  const res = await api.get<ApiResponse<CompanyResponse[]>>("/companies/search", {
    params: { q: query },
  });
  return res.data;
};

export const joinCompany = async (companyId: string) => {
  const res = await api.post<ApiResponse<null>>(`/companies/${companyId}/join`);
  return res.data;
};

export const getCompanyRecruiters = async () => {
  const res = await api.get<ApiResponse<CompanyRecruiterResponse[]>>("/companies/me/recruiters");
  return res.data;
};

export const approveCompanyRecruiter = async (recruiterUserId: string) => {
  const res = await api.patch<ApiResponse<null>>(
    `/companies/me/recruiters/${recruiterUserId}/approve`
  );
  return res.data;
};

export const removeCompanyRecruiter = async (recruiterUserId: string) => {
  const res = await api.delete<ApiResponse<null>>(
    `/companies/me/recruiters/${recruiterUserId}`
  );
  return res.data;
};

export const deleteCompany = async () => {
  const res = await api.delete<ApiResponse<null>>("/companies/me");
  return res.data;
};

export const leaveCompany = async () => {
  const res = await api.post<ApiResponse<null>>("/companies/me/leave");
  return res.data;
};

export const getPublicCompanyBySlug = async (slug: string) => {
  const res = await api.get<ApiResponse<CompanyPublicResponse>>(`/companies/public/${slug}`);
  return res.data;
};

export const getPublicCompanyJobs = async (slug: string) => {
  const res = await api.get<ApiResponse<JobsResponse[]>>(`/companies/public/${slug}/jobs`);
  return res.data;
};

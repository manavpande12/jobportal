import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CompanyStatus } from "@/features/company/types/company";
import {
  CompanyDeletionRequest,
  CompanyFilterRequest,
  CompanyPageRequest,
  UserDeletionRequest,
  UserFilterRequest,
  UserPageRequest,
} from "../types/admin.types";
import {
  getAdminCompanyRecruiters,
  getAllCompanies,
  getAllUsers,
  getCompanyStats,
  getUserStats,
  makeCompanyAdmin,
  updateCompanyDeletionStatus,
  updateCompanyStatus,
  updateUserDeletionStatus,
} from "../services/admin.service";

export const useGetAllUsers = (filter?: UserFilterRequest, pagination?: UserPageRequest) => {
  return useQuery({
    queryKey: ["users", filter, pagination],
    queryFn: async () => {
      const res = await getAllUsers(filter, pagination);
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetUserStats = () => {
  return useQuery({
    queryKey: ["user-stats"],
    queryFn: async () => {
      const res = await getUserStats();
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useUserDeletionStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UserDeletionRequest }) =>
      updateUserDeletionStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["user-stats"] });
    },
  });
};

export const useGetAllCompanies = (
  filter?: CompanyFilterRequest,
  pagination?: CompanyPageRequest
) => {
  return useQuery({
    queryKey: ["admin-companies", filter, pagination],
    queryFn: async () => {
      const res = await getAllCompanies(filter, pagination);
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useUpdateCompanyStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: CompanyStatus }) =>
      updateCompanyStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
      queryClient.invalidateQueries({ queryKey: ["admin-company-stats"] });
    },
  });
};

export const useCompanyDeletionStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CompanyDeletionRequest }) =>
      updateCompanyDeletionStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
      queryClient.invalidateQueries({ queryKey: ["admin-company-stats"] });
    },
  });
};

export const useGetCompanyStats = () => {
  return useQuery({
    queryKey: ["admin-company-stats"],
    queryFn: async () => {
      const res = await getCompanyStats();
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useGetAdminCompanyRecruiters = (companyId: string | null, enabled = true) => {
  return useQuery({
    queryKey: ["admin-company-recruiters", companyId],
    queryFn: async () => {
      const res = await getAdminCompanyRecruiters(companyId!);
      return res.data;
    },
    enabled: Boolean(companyId) && enabled,
  });
};

export const useMakeCompanyAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ companyId, recruiterUserId }: { companyId: string; recruiterUserId: string }) =>
      makeCompanyAdmin(companyId, recruiterUserId),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin-company-recruiters", variables.companyId] });
      queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
    },
  });
};

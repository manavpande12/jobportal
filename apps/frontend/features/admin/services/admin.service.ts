import { api } from "@/common/lib/api";
import { ApiResponse, PageResponse } from "@/common/types/api.types";
import { UserDeletionRequest, UserFilterRequest, UserInfoResponse, UserPageRequest, UserStatResponse } from "../types/admin.types";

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

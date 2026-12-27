import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { ChangePasswordRequest, SessionResponse } from "../types/settings.types";

export const getActiveSessions = async () => {
  const res = await api.get<ApiResponse<SessionResponse[]>>("/auth/sessions");
  return res.data.data;
};

export const revokeSession = async (sessionId: string) => {
  const res = await api.delete<ApiResponse<null>>(`/auth/sessions/${sessionId}`);
  return res.data;
};

export const revokeOtherSessions = async () => {
  const res = await api.delete<ApiResponse<null>>("/auth/sessions/others");
  return res.data;
};

export const changePassword = async (data: ChangePasswordRequest) => {
  const res = await api.put<ApiResponse<null>>("/users/change-password", data);
  return res.data;
};

export const deleteOwnAccount = async () => {
  const res = await api.delete<ApiResponse<null>>("/users/me");
  return res.data;
};

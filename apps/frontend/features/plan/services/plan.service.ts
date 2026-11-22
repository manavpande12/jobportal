import { api } from "@/common/lib/api";
import {
  PlanRequest,
  PlanResponse,
  PlanStatus,
  PlanStatusRequest,
} from "../types/plan.types";
import { ApiResponse } from "@/common/types/api.types";
import { RoleType } from "@/common/types/role.types";

export const createPlan = async (req: PlanRequest) => {
  const res = await api.post<ApiResponse<null>>("/plans", req);
  return res.data;
};

export const updatePlan = async (id: string, req: PlanRequest) => {
  const res = await api.put<ApiResponse<null>>(`/plans/${id}`, req);
  return res.data;
};

export const getAllPlans = async () => {
  const res = await api.get<ApiResponse<PlanResponse[]>>("/plans");
  return res.data;
};

export const getPlanById = async (id: string) => {
  const res = await api.get<ApiResponse<PlanResponse>>(`/plans/${id}`);
  return res.data;
};

export const updatePlanStatus = async (id: string, req: PlanStatusRequest) => {
  const res = await api.patch<ApiResponse<null>>(`/plans/${id}/status`, req);
  return res.data;
};

export const getActivePlans = async (role: RoleType) => {
  const res = await api.get<ApiResponse<PlanResponse[]>>("/plans/available", {
    params: { role },
  });
  return res.data;
};

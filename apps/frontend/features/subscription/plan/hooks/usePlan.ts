import {
  createPlan,
  getActivePlans,
  getAllPlans,
  getPlanById,
  updatePlan,
  updatePlanStatus,
} from "../services/plan.service";
import { PlanRequest, PlanStatusRequest } from "../types/plan.types";
import { RoleType } from "@/common/types/role.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCreatePlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["plans"],
      });
      queryClient.invalidateQueries({
        queryKey: ["active-plans"],
      });
    },
  });
};

export const useUpdatePlan = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: PlanRequest }) => updatePlan(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["plans"],
      });
      queryClient.invalidateQueries({
        queryKey: ["plan", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["active-plans"],
      });
    },
  });
};

export const useGetAllPlans = () => {
  return useQuery({
    queryKey: ["plans"],
    queryFn: async () => {
      const res = await getAllPlans();
      return res.data;
    },
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });
};

export const useGetPlanById = (id?: string) => {
  return useQuery({
    queryKey: ["plan", id],
    queryFn: async () => {
      const res = await getPlanById(id!);
      return res.data;
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });
};

export const useUpdatePlanStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: PlanStatusRequest }) => updatePlanStatus(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["plans"],
      });
      queryClient.invalidateQueries({
        queryKey: ["plan", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["active-plans"],
      });
    },
  });
};

export const useGetActivePlans = (role: RoleType) => {
  return useQuery({
    queryKey: ["active-plans", role],
    queryFn: async () => {
      const res = await getActivePlans(role);
      return res.data;
    },
    staleTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });
};

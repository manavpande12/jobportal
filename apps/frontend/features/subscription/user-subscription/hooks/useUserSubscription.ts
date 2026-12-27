import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cancelSubscription, createSubscription, getMySubscriptions } from "../service/user-subscription.service";

export const useCreateSubscription = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["user-subscription"],
      });
    },
  });
};

export const useCancelSubscription = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: cancelSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-subscription"] });
      queryClient.invalidateQueries({ queryKey: ["payments"] });
    },
  });
};

export const useGetSubscription = (enabled = true) => {
  return useQuery({
    queryKey: ["user-subscription"],
    queryFn: async () => {
      const res = await getMySubscriptions();
      return res.data;
    },
    enabled,
    staleTime: 1000 * 60 * 5,
  });
};

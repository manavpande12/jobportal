import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cancelSubscription, createSubscription, getMyEntitlements, getMySubscriptions } from "../service/user-subscription.service";
import { FeatureKey } from "../types/user-subscription.types";

export const useCreateSubscription = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSubscription,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["user-subscription"],
      });
      queryClient.invalidateQueries({
        queryKey: ["user-entitlements"],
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
      queryClient.invalidateQueries({ queryKey: ["user-entitlements"] });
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

export const useGetMyEntitlements = (enabled = true) => {
  return useQuery({
    queryKey: ["user-entitlements"],
    queryFn: async () => {
      const res = await getMyEntitlements();
      return res.data;
    },
    enabled,
    staleTime: 1000 * 60 * 2,
  });
};

export const useHasFeature = (featureKey: FeatureKey, enabled = true) => {
  const { data } = useGetMyEntitlements(enabled);
  return Boolean(data?.[featureKey]);
};

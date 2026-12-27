import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPayment, initiatePayment, verifyPayment } from "../service/payment.service";

export const useInitiatePayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: initiatePayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
    },
  });
};

export const useVerifyPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: verifyPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
      queryClient.invalidateQueries({ queryKey: ["user-subscription"] });
      queryClient.invalidateQueries({ queryKey: ["user-entitlements"] });
    },
  });
};

export const useGetPayment = (subscriptionId?: string) => {
  return useQuery({
    queryKey: ["payments", subscriptionId],
    queryFn: async () => {
      const res = await getPayment(subscriptionId!);
      return res.data;
    },
    enabled: !!subscriptionId,
    staleTime: 1000 * 60 * 5,
  });
};

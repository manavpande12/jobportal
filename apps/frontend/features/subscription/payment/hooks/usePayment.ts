import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPayment, initiatePayment } from "../service/payment.service";

export const useInitiatePayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: initiatePayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
    },
  });
};

export const useGetPayment = (paymentId?: string) => {
  return useQuery({
    queryKey: ["payments"],
    queryFn: async () => {
      const res = await getPayment(paymentId!);
      return res.data;
    },
    enabled: !!paymentId,
    staleTime: 1000 * 60 * 5,
  });
};

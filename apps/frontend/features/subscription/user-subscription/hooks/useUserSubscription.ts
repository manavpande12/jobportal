import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createSubscription, getMySubscriptions } from "../service/user-subscription.service";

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

export const useGetSubscription = () => {
  return useQuery({
    queryKey: ["user-subscription"],
    queryFn: async () => {
      const res = await getMySubscriptions();
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
};

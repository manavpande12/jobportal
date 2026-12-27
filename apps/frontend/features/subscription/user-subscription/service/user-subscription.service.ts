import { api } from "@/common/lib/api";
import { SubscriptionRequest, SubscriptionResponse } from "../types/user-subscription.types";
import { ApiResponse } from "@/common/types/api.types";

export const createSubscription = async (request: SubscriptionRequest) => {
  const res = await api.post<ApiResponse<SubscriptionResponse>>("/subscriptions", request);
  return res.data;
};

export const getMySubscriptions = async () => {
  const res = await api.get<ApiResponse<SubscriptionResponse[]>>("/subscriptions/me");
  return res.data;
};

export const cancelSubscription = async (subscriptionId: string) => {
  const res = await api.post<ApiResponse<SubscriptionResponse>>(`/subscriptions/${subscriptionId}/cancel`);
  return res.data;
};

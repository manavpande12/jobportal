import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { PaymentCheckoutResponse, PaymentRequest, PaymentResponse, PaymentVerificationRequest } from "../types/payment.types";

export const initiatePayment = async (req: PaymentRequest) => {
  const res = await api.post<ApiResponse<PaymentCheckoutResponse>>("/payments/initiate", req);
  return res.data;
};

export const verifyPayment = async (req: PaymentVerificationRequest) => {
  const res = await api.post<ApiResponse<PaymentResponse>>("/payments/verify", req);
  return res.data;
};

export const getPayment = async (subscriptionId: string) => {
  const res = await api.get<ApiResponse<PaymentResponse[]>>(`/payments/${subscriptionId}`);
  return res.data;
};

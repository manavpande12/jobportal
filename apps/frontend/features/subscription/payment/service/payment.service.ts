import { api } from "@/common/lib/api";
import { ApiResponse } from "@/common/types/api.types";
import { PaymentCheckoutResponse } from "../types/payment.types";

export const initiatePayment = async (req: PaymentRequest) => {
  const res = await api.post<ApiResponse<PaymentCheckoutResponse>>("/payments/initiate", req);
  return res.data;
};

export const getPayment = async (paymentId: string) => {
  const res = await api.get<ApiResponse<PaymentResponse[]>>(`/payments/${paymentId}`);
  return res.data;
};

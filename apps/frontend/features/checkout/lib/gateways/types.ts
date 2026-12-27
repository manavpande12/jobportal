import {
  PaymentCheckoutResponse,
  PaymentVerificationRequest,
} from "@/features/subscription/payment/types/payment.types";

export type GatewayCheckoutContext = {
  checkout: PaymentCheckoutResponse;
  planName: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  onSuccess: (payload: PaymentVerificationRequest) => Promise<void>;
  onDismiss: () => void;
};

export type GatewayCheckoutHandler = (context: GatewayCheckoutContext) => Promise<void>;

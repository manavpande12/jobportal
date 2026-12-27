import { PaymentGateway } from "@/features/subscription/payment/types/payment.types";
import { handleRazorpayCheckout } from "./razorpay.handler";
import { GatewayCheckoutContext, GatewayCheckoutHandler } from "./types";

const GATEWAY_HANDLERS: Partial<Record<PaymentGateway, GatewayCheckoutHandler>> = {
  [PaymentGateway.Razorpay]: handleRazorpayCheckout,
};

export const launchPaymentGateway = async (
  gateway: PaymentGateway,
  context: GatewayCheckoutContext
) => {
  const handler = GATEWAY_HANDLERS[gateway];
  if (!handler) {
    throw new Error(`${gateway} payments are not available yet.`);
  }
  await handler(context);
};

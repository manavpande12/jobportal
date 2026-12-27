import { CARD_ONLY_CONFIG, loadRazorpayScript } from "../razorpay";
import { GatewayCheckoutHandler } from "./types";

export const handleRazorpayCheckout: GatewayCheckoutHandler = async ({
  checkout,
  planName,
  prefill,
  onSuccess,
  onDismiss,
}) => {
  const loaded = await loadRazorpayScript();
  if (!loaded || !window.Razorpay) {
    throw new Error("Unable to load Razorpay. Please try again.");
  }

  const isInr = checkout.currency?.toUpperCase() === "INR";

  new window.Razorpay({
    key: checkout.gatewayKeyId,
    amount: Math.round(checkout.amount * 100),
    currency: checkout.currency,
    name: "JobPortal",
    description: `${planName} subscription`,
    order_id: checkout.gatewayOrderId,
    prefill,
    method: isInr
      ? { card: true, upi: true, netbanking: true, wallet: true, emi: false, paylater: false }
      : { card: true, upi: false, netbanking: false, wallet: false, emi: false, paylater: false },
    ...(isInr ? {} : { config: CARD_ONLY_CONFIG }),
    handler: async (response) => {
      await onSuccess({
        paymentId: checkout.paymentId,
        gatewayOrderId: response.razorpay_order_id,
        gatewayTransactionId: response.razorpay_payment_id,
        signature: response.razorpay_signature,
      });
    },
    modal: {
      ondismiss: onDismiss,
    },
  }).open();
};

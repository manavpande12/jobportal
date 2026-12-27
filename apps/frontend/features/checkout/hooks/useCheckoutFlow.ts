"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useGetUser } from "@/common/hooks/useUser";
import { RoleType } from "@/common/types/role.types";
import { useInitiatePayment, useVerifyPayment } from "@/features/subscription/payment/hooks/usePayment";
import { PaymentGateway } from "@/features/subscription/payment/types/payment.types";
import { useGetActivePlans } from "@/features/subscription/plan/hooks/usePlan";
import {
  useCancelSubscription,
  useCreateSubscription,
  useGetSubscription,
} from "@/features/subscription/user-subscription/hooks/useUserSubscription";
import { SubscriptionStatus } from "@/features/subscription/user-subscription/types/user-subscription.types";
import { getCheckoutError } from "../lib/checkout.utils";
import { launchPaymentGateway } from "../lib/gateways";

export function useCheckoutFlow(
  planId: string,
  initialPricingId?: string,
  initialGateway: PaymentGateway = PaymentGateway.Razorpay
) {
  const router = useRouter();
  const { data: user } = useGetUser();
  const planRole = user?.role === RoleType.RECRUITER ? RoleType.RECRUITER : RoleType.JOB_SEEKER;
  const subscriptionsPath = "/job-seeker/subscriptions";

  const { data: activePlans = [], isLoading: planLoading, isError: planError } = useGetActivePlans(planRole);
  const { data: subscriptions = [] } = useGetSubscription();
  const { mutateAsync: createSubscription, isPending: creating } = useCreateSubscription();
  const { mutateAsync: initiatePayment, isPending: initiating } = useInitiatePayment();
  const { mutateAsync: verifyPayment, isPending: verifying } = useVerifyPayment();
  const { mutate: cancelSubscription, isPending: cancelling } = useCancelSubscription();

  const [selectedPricingId, setSelectedPricingId] = useState(initialPricingId);
  const [selectedGateway, setSelectedGateway] = useState<PaymentGateway>(initialGateway);
  const [modalOpen, setModalOpen] = useState(false);

  const plan = useMemo(() => activePlans.find((item) => item.id === planId), [activePlans, planId]);
  const selectedPricing = useMemo(() => {
    if (!plan || plan.pricingOptions.length === 0) return undefined;
    return plan.pricingOptions.find((option) => option.id === selectedPricingId) ?? plan.pricingOptions[0];
  }, [plan, selectedPricingId]);

  const activeSubscription = subscriptions.find((s) => s.status === SubscriptionStatus.Active);
  const pendingSubscription = subscriptions.find((s) => s.status === SubscriptionStatus.Pending);

  const startGatewayCheckout = async (subscriptionId: string, planName: string) => {
    const { data: checkout } = await initiatePayment({
      subscriptionId,
      paymentGateway: selectedGateway,
    });

    setModalOpen(true);
    try {
      await launchPaymentGateway(selectedGateway, {
        checkout,
        planName,
        prefill: {
          name: user ? `${user.firstName} ${user.lastName}`.trim() : undefined,
          email: user?.email,
        },
        onSuccess: async (payload) => {
          try {
            await verifyPayment(payload);
            toast.success("Payment verified! Your subscription is now active.");
            router.push(subscriptionsPath);
          } catch (err) {
            toast.error(getCheckoutError(err, "Payment verification failed."));
          } finally {
            setModalOpen(false);
          }
        },
        onDismiss: () => {
          setModalOpen(false);
          toast.info("Payment window closed. You can resume payment anytime.");
        },
      });
    } catch (err) {
      setModalOpen(false);
      throw err;
    }
  };

  const handlePay = async () => {
    if (!user) return router.push("/login");
    if (!plan || !selectedPricing) return;

    try {
      const { data: subscription } = await createSubscription({
        pricingId: selectedPricing.id,
      });

      if (subscription.status === SubscriptionStatus.Active) {
        toast.success("Your free subscription is now active.");
        router.push(subscriptionsPath);
        return;
      }

      await startGatewayCheckout(subscription.id, plan.name);
    } catch (err) {
      toast.error(getCheckoutError(err, "Unable to start subscription checkout."));
    }
  };

  const handleResumePending = async () => {
    if (!pendingSubscription) return;
    try {
      await startGatewayCheckout(pendingSubscription.id, pendingSubscription.planName);
    } catch (err) {
      toast.error(getCheckoutError(err, "Unable to resume payment."));
    }
  };

  const handleCancelPending = () => {
    if (!pendingSubscription) return;
    cancelSubscription(pendingSubscription.id, {
      onSuccess: () => toast.success("Pending subscription cancelled."),
      onError: (err) => toast.error(getCheckoutError(err, "Unable to cancel pending subscription.")),
    });
  };

  return {
    plan,
    planLoading,
    planError,
    selectedPricing,
    setSelectedPricingId,
    selectedGateway,
    setSelectedGateway,
    activeSubscription,
    pendingSubscription,
    subscriptionsPath,
    isBusy: creating || initiating || verifying || modalOpen,
    cancelling,
    handlePay,
    handleResumePending,
    handleCancelPending,
  };
}

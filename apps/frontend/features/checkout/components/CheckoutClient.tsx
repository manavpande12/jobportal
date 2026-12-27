"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/common/components/ui/button";
import { Skeleton } from "@/common/components/ui/skeleton";
import { useCheckoutFlow } from "../hooks/useCheckoutFlow";
import { CheckoutOrderSummary } from "./CheckoutOrderSummary";
import { CheckoutPaymentPanel } from "./CheckoutPaymentPanel";

interface CheckoutClientProps {
  planId: string;
  initialPricingId?: string;
}

export const CheckoutClient = ({ planId, initialPricingId }: CheckoutClientProps) => {
  const flow = useCheckoutFlow(planId, initialPricingId);

  if (flow.planLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 min-h-[calc(100vh-5.25rem)] space-y-6">
        <Skeleton className="h-8 w-56" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-80 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      </div>
    );
  }

  if (flow.planError || !flow.plan) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Plan not found</h1>
        <p className="text-sm text-muted-foreground">The selected plan is unavailable or no longer active.</p>
        <Button asChild variant="outline">
          <Link href="/pricing">Back to Pricing</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 min-h-[calc(100vh-5.25rem)] space-y-6">
      <div className="space-y-2">
        <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" />
          Back to Pricing
        </Link>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Complete Your Purchase</h1>
        <p className="text-sm text-muted-foreground">
          Review your plan and complete payment securely in {flow.selectedPricing?.currency ?? "INR"}.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 items-start">
        <CheckoutOrderSummary plan={flow.plan} selectedPricing={flow.selectedPricing} />
        <CheckoutPaymentPanel
          plan={flow.plan}
          selectedPricing={flow.selectedPricing}
          onSelectPricing={flow.setSelectedPricingId}
          selectedGateway={flow.selectedGateway}
          onSelectGateway={flow.setSelectedGateway}
          activeSubscription={flow.activeSubscription}
          pendingSubscription={flow.pendingSubscription}
          subscriptionsPath={flow.subscriptionsPath}
          isBusy={flow.isBusy}
          isCancelling={flow.cancelling}
          onPay={flow.handlePay}
          onResumePending={flow.handleResumePending}
          onCancelPending={flow.handleCancelPending}
        />
      </div>
    </div>
  );
};

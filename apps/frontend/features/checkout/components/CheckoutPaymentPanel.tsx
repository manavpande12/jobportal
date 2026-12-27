"use client";

import { CreditCard, Loader2, ShieldCheck } from "lucide-react";

import { Button } from "@/common/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { formatUsdPrice } from "@/features/subscription/components/subscription.utils";
import { PaymentGateway } from "@/features/subscription/payment/types/payment.types";
import { PlanResponse, PricingResponse } from "@/features/subscription/plan/types/plan.types";
import { SubscriptionResponse } from "@/features/subscription/user-subscription/types/user-subscription.types";
import { BillingCycleSelector } from "./BillingCycleSelector";
import { CheckoutAlerts } from "./CheckoutAlerts";
import { PaymentMethodSelector } from "./PaymentMethodSelector";

type Props = {
  plan: PlanResponse;
  selectedPricing?: PricingResponse;
  onSelectPricing: (pricingId: string) => void;
  selectedGateway: PaymentGateway;
  onSelectGateway: (gateway: PaymentGateway) => void;
  activeSubscription?: SubscriptionResponse;
  pendingSubscription?: SubscriptionResponse;
  subscriptionsPath: string;
  isBusy: boolean;
  isCancelling: boolean;
  onPay: () => void;
  onResumePending: () => void;
  onCancelPending: () => void;
};

export function CheckoutPaymentPanel({
  plan,
  selectedPricing,
  onSelectPricing,
  selectedGateway,
  onSelectGateway,
  activeSubscription,
  pendingSubscription,
  subscriptionsPath,
  isBusy,
  isCancelling,
  onPay,
  onResumePending,
  onCancelPending,
}: Props) {
  const isFree = selectedPricing ? selectedPricing.price === 0 : false;
  const hasExisting = Boolean(activeSubscription || pendingSubscription);

  return (
    <Card className="bg-background!">
      <CardHeader>
        <CardTitle className="text-lg">Payment Details</CardTitle>
        <CardDescription>All subscriptions are billed in USD ($).</CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <CheckoutAlerts
          planId={plan.id}
          activeSubscription={activeSubscription}
          pendingSubscription={pendingSubscription}
          subscriptionsPath={subscriptionsPath}
          isBusy={isBusy}
          isCancelling={isCancelling}
          onResumePending={onResumePending}
          onCancelPending={onCancelPending}
        />

        {!hasExisting && (
          <>
            <BillingCycleSelector
              options={plan.pricingOptions}
              selectedId={selectedPricing?.id}
              onSelect={onSelectPricing}
            />

            {!isFree && <PaymentMethodSelector selected={selectedGateway} onSelect={onSelectGateway} />}

            <Separator />

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Currency</span>
                <span className="font-medium text-foreground">USD ($)</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-base pt-1">
                <span>Total Due Today</span>
                <span>{selectedPricing ? formatUsdPrice(selectedPricing.price) : "-"}</span>
              </div>
            </div>

            <Button className="w-full" size="lg" onClick={onPay} disabled={isBusy || !selectedPricing}>
              {isBusy ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Processing...
                </>
              ) : isFree ? (
                "Activate Free Plan"
              ) : (
                <>
                  <CreditCard className="mr-2 size-4" />
                  Pay {selectedPricing ? formatUsdPrice(selectedPricing.price) : ""} USD
                </>
              )}
            </Button>
          </>
        )}

        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground pt-1">
          <ShieldCheck className="size-3.5 text-primary" />
          <span>Secured by Razorpay · Card payments only</span>
        </div>
      </CardContent>
    </Card>
  );
}

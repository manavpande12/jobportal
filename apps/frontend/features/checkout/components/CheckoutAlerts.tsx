"use client";

import Link from "next/link";
import { AlertCircle, CheckCircle2, CreditCard, Loader2, XCircle } from "lucide-react";

import { Button } from "@/common/components/ui/button";
import { formatPrice } from "@/features/subscription/components/subscription.utils";
import { SubscriptionResponse } from "@/features/subscription/user-subscription/types/user-subscription.types";

type Props = {
  planId: string;
  activeSubscription?: SubscriptionResponse;
  pendingSubscription?: SubscriptionResponse;
  subscriptionsPath: string;
  isBusy: boolean;
  isCancelling: boolean;
  onResumePending: () => void;
  onCancelPending: () => void;
};

export function CheckoutAlerts({
  planId,
  activeSubscription,
  pendingSubscription,
  subscriptionsPath,
  isBusy,
  isCancelling,
  onResumePending,
  onCancelPending,
}: Props) {
  if (activeSubscription) {
    return (
      <div className="rounded-lg border border-primary/30 bg-primary/5 p-3.5 text-sm space-y-2">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
          <p>
            You already have an active <span className="font-semibold">{activeSubscription.planName}</span> subscription.
          </p>
        </div>
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link href={subscriptionsPath}>Manage Subscription</Link>
        </Button>
      </div>
    );
  }

  if (pendingSubscription) {
    const isSamePlan = pendingSubscription.planId === planId;
    return (
      <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-sm space-y-3">
        <div className="flex items-start gap-2 text-amber-900 dark:text-amber-300">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <p>
            Pending subscription for <span className="font-semibold">{pendingSubscription.planName}</span> (
            {formatPrice(pendingSubscription.amountPaid, pendingSubscription.currency)}).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isSamePlan && (
            <Button size="sm" onClick={onResumePending} disabled={isBusy || isCancelling} className="flex-1">
              {isBusy ? <Loader2 className="mr-1.5 size-4 animate-spin" /> : <CreditCard className="mr-1.5 size-4" />}
              Resume Payment
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={onCancelPending}
            disabled={isBusy || isCancelling}
            className="text-destructive hover:text-destructive"
          >
            <XCircle className="mr-1.5 size-4" />
            {isCancelling ? "Cancelling..." : "Cancel Pending"}
          </Button>
        </div>
      </div>
    );
  }

  return null;
}

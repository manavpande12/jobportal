"use client";

import Link from "next/link";
import { CalendarDays, XCircle } from "lucide-react";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card } from "@/common/components/ui/card";
import {
  SubscriptionResponse,
  SubscriptionStatus,
  SubscriptionStatusStyles,
} from "../../user-subscription/types/user-subscription.types";
import { PaymentHistoryDialog } from "../PaymentHistoryDialog";
import { formatPrice, formatSubscriptionDate } from "../subscription.utils";

type Props = {
  subscription: SubscriptionResponse;
  isCancelling: boolean;
  onCancelPending: (subscriptionId: string) => void;
};

export function SubscriptionHistoryCard({ subscription, isCancelling, onCancelPending }: Props) {
  const isPending = subscription.status === SubscriptionStatus.Pending;
  const periodLabel = subscription.startDate
    ? `${formatSubscriptionDate(subscription.startDate)} – ${formatSubscriptionDate(subscription.endDate, "No expiry")}`
    : "Not activated";

  return (
    <Card className="flex flex-col gap-2.5 rounded-2xl bg-background! p-3.5 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold leading-tight">{subscription.planName}</h3>
          <p className="text-[11px] text-muted-foreground">{subscription.planCode}</p>
        </div>
        <Badge
          variant="secondary"
          className={`shrink-0 rounded-full px-2 py-0 text-[10px] ${SubscriptionStatusStyles[subscription.status]}`}
        >
          {subscription.status}
        </Badge>
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold">{formatPrice(subscription.amountPaid, subscription.currency)}</span>
          <span className="text-[11px] text-muted-foreground">
            / {subscription.billingCycle.replace("_", " ").toLowerCase()}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground">{subscription.validityDays}d</span>
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <span className="flex min-w-0 items-center gap-1 truncate">
          <CalendarDays className="size-3 shrink-0" />
          <span className="truncate">{periodLabel}</span>
        </span>
        <span className="shrink-0">{formatSubscriptionDate(subscription.createdAt)}</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t pt-2.5">
        <PaymentHistoryDialog subscriptionId={subscription.id} planName={subscription.planName} />
        {isPending && (
          <>
            <Button asChild size="sm" className="ml-auto h-7 px-2.5 text-xs">
              <Link href={`/pricing/checkout?planId=${subscription.planId}`}>Pay Now</Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-7 px-2.5 text-xs text-destructive hover:text-destructive"
              disabled={isCancelling}
              onClick={() => onCancelPending(subscription.id)}
            >
              <XCircle className="mr-1 size-3" />
              Cancel
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}

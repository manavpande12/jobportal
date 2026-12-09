import { CalendarDays, CreditCard, RefreshCw } from "lucide-react";

import { Badge } from "@/common/components/ui/badge";
import { Card, CardContent } from "@/common/components/ui/card";
import { SubscriptionResponse, SubscriptionStatusStyles } from "../user-subscription/types/user-subscription.types";
import { format } from "date-fns";

type Props = {
  subscriptions: SubscriptionResponse[];
};

export const formatDate = (date: string) => format(new Date(date), "dd MMM yyyy");

const formatPrice = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);

export default function SubscriptionHistory({ subscriptions }: Props) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Subscription History</h2>
        <p className="text-sm text-muted-foreground">View your previous subscriptions and payment details.</p>
      </div>

      {subscriptions.length === 0 ? (
        <Card className="bg-background!">
          <CardContent className="flex flex-col items-center justify-center gap-2 py-10 text-center">
            <CreditCard className="size-8 text-muted-foreground" />
            <p className="font-medium">No subscription history</p>
            <p className="text-sm text-muted-foreground">Your previous subscriptions will appear here.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {subscriptions.map((subscription) => (
            <Card key={subscription.id} className="bg-background! p-0! py-2!">
              <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Plan Details */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{subscription.planName}</h3>

                    <Badge variant="secondary" className={SubscriptionStatusStyles[subscription.status]}>
                      {subscription.status}
                    </Badge>
                  </div>

                  <p className="text-xs text-muted-foreground">{subscription.planCode}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="size-3.5" />
                      {formatDate(subscription.startDate)} – {formatDate(subscription.endDate)}
                    </span>

                    <span className="flex items-center gap-1">
                      <RefreshCw className="size-3.5" />
                      Auto-renew: {subscription.autoRenew ? "Yes" : "No"}
                    </span>
                  </div>
                </div>

                {/* Payment Details */}
                <div className="sm:text-right">
                  <p className="font-semibold">{formatPrice(subscription.amountPaid, subscription.currency)}</p>

                  <p className="text-xs text-muted-foreground">
                    {subscription.billingCycle.toLowerCase()} · {subscription.validityDays} days
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">Purchased {formatDate(subscription.createdAt)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}

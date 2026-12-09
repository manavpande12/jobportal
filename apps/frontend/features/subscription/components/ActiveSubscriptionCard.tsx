import { CalendarDays, CheckCircle2, Clock, CreditCard, RefreshCw } from "lucide-react";

import { Badge } from "@/common/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/common/components/ui/card";
import { SubscriptionResponse } from "../user-subscription/types/user-subscription.types";
import { format } from "date-fns";

type Props = {
  subscription: SubscriptionResponse;
};

export const formatDate = (date: string) => format(new Date(date), "dd MMM yyyy");

const formatPrice = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);

export default function ActiveSubscriptionCard({ subscription }: Props) {
  return (
    <Card className="overflow-hidden relative border-primary/30  bg-background!">
      <div className="pointer-events-none absolute -left-20 -bottom-20 size-72 rounded-full bg-primary/10 blur-[100px]" />
      <div className="h-1.5 bg-primary" />

      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Current Subscription</p>
          <CardTitle className="text-2xl">{subscription.planName}</CardTitle>
          <p className="text-sm text-muted-foreground">{subscription.planCode}</p>
        </div>

        <Badge className="gap-1 bg-primary hover:bg-primary">
          <CheckCircle2 className="size-3.5" />
          Active
        </Badge>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex flex-wrap items-end gap-2">
          <span className="text-3xl font-bold">{formatPrice(subscription.amountPaid, subscription.currency)}</span>
          <span className="pb-1 text-sm text-muted-foreground">/ {subscription.billingCycle.toLowerCase()}</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Detail icon={<CalendarDays />} label="Start Date" value={formatDate(subscription.startDate)} />

          <Detail icon={<Clock />} label="Expiry Date" value={formatDate(subscription.endDate)} />

          <Detail icon={<CreditCard />} label="Validity" value={`${subscription.validityDays} Days`} />

          <Detail icon={<RefreshCw />} label="Auto Renewal" value={subscription.autoRenew ? "Enabled" : "Disabled"} />
        </div>

        <div className="flex items-center justify-between border-t pt-4 text-sm">
          <span className="text-muted-foreground">Subscription ID</span>
          <span className="font-medium">{subscription.id}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function Detail({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-muted-foreground">
        <span className="[&>svg]:size-4">{icon}</span>
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2, Clock, CreditCard, XCircle } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/common/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { useCancelSubscription } from "../user-subscription/hooks/useUserSubscription";
import { SubscriptionResponse } from "../user-subscription/types/user-subscription.types";
import { PaymentHistoryDialog } from "./PaymentHistoryDialog";
import { formatPrice, formatSubscriptionDate } from "./subscription.utils";

type Props = {
  subscription: SubscriptionResponse;
};

export default function ActiveSubscriptionCard({ subscription }: Props) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { mutate: cancel, isPending } = useCancelSubscription();

  const handleCancel = () => {
    cancel(subscription.id, {
      onSuccess: () => {
        toast.success("Subscription cancelled.");
        setConfirmOpen(false);
      },
      onError: () => {
        toast.error("Unable to cancel subscription.");
      },
    });
  };

  return (
    <>
      <Card className="overflow-hidden relative border-primary/30 bg-background!">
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

          <div className="grid gap-4 sm:grid-cols-3">
            <Detail icon={<CalendarDays />} label="Start Date" value={formatSubscriptionDate(subscription.startDate)} />

            <Detail icon={<Clock />} label="Expiry Date" value={formatSubscriptionDate(subscription.endDate, "No expiry")} />

            <Detail icon={<CreditCard />} label="Validity" value={`${subscription.validityDays} Days`} />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t pt-4 text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 min-w-0">
              <span className="text-muted-foreground shrink-0">Subscription ID</span>
              <span className="font-medium truncate">{subscription.id}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <PaymentHistoryDialog subscriptionId={subscription.id} planName={subscription.planName} />
              <Button
                variant="outline"
                size="sm"
                className="text-destructive hover:text-destructive shrink-0"
                onClick={() => setConfirmOpen(true)}
              >
                <XCircle className="mr-1.5 size-4" />
                Cancel Plan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel subscription?</DialogTitle>
            <DialogDescription>
              Your {subscription.planName} subscription will be cancelled immediately.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)} disabled={isPending}>
              Keep Plan
            </Button>
            <Button variant="destructive" onClick={handleCancel} disabled={isPending}>
              {isPending ? "Cancelling..." : "Cancel Subscription"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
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

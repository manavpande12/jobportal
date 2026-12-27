"use client";

import { useState } from "react";
import { Receipt } from "lucide-react";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/common/components/ui/dialog";
import { Skeleton } from "@/common/components/ui/skeleton";
import { useGetPayment } from "../payment/hooks/usePayment";
import { PaymentStatus } from "../payment/types/payment.types";
import { formatPrice, formatSubscriptionDate } from "./subscription.utils";

const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  [PaymentStatus.Initiated]: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  [PaymentStatus.Success]: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  [PaymentStatus.Failed]: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  [PaymentStatus.Refunded]: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
};

type Props = {
  subscriptionId: string;
  planName: string;
  triggerLabel?: string;
};

export function PaymentHistoryDialog({ subscriptionId, planName, triggerLabel = "Payments" }: Props) {
  const [open, setOpen] = useState(false);
  const { data: payments = [], isLoading } = useGetPayment(open ? subscriptionId : undefined);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Receipt className="mr-1.5 size-3.5" />
          {triggerLabel}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Payment History</DialogTitle>
          <DialogDescription>Transactions for {planName}</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-3 py-2">
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
          </div>
        ) : payments.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">No payments recorded for this subscription.</div>
        ) : (
          <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
            {payments.map((payment) => (
              <div key={payment.id} className="rounded-lg border p-3.5 text-sm space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">{formatPrice(payment.amount, payment.currency)} {payment.currency}</span>
                  <Badge variant="secondary" className={PAYMENT_STATUS_STYLES[payment.status]}>
                    {payment.status}
                  </Badge>
                </div>

                <div className="grid gap-1 text-xs text-muted-foreground">
                  <p>
                    Gateway: <span className="text-foreground">{payment.paymentGateway}</span>
                  </p>
                  {payment.gatewayOrderId && (
                    <p className="truncate">
                      Order ID: <span className="text-foreground font-mono">{payment.gatewayOrderId}</span>
                    </p>
                  )}
                  {payment.gatewayTransactionId && (
                    <p className="truncate">
                      Transaction: <span className="text-foreground font-mono">{payment.gatewayTransactionId}</span>
                    </p>
                  )}
                  {payment.failureReason && (
                    <p className="text-destructive">Reason: {payment.failureReason}</p>
                  )}
                  <p>
                    {payment.paidAt
                      ? `Paid ${formatSubscriptionDate(payment.paidAt)}`
                      : `Initiated ${formatSubscriptionDate(payment.createdAt)}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

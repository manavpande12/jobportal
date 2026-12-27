"use client";

import { Check, CreditCard, Lock } from "lucide-react";
import clsx from "clsx";

import { Label } from "@/common/components/ui/label";
import { PaymentGateway } from "@/features/subscription/payment/types/payment.types";

type Props = {
  selected: PaymentGateway;
  onSelect: (gateway: PaymentGateway) => void;
  currency?: string;
};

export function PaymentMethodSelector({ selected, onSelect, currency = "INR" }: Props) {
  const isInr = currency.toUpperCase() === "INR";

  const paymentMethods: Array<{
    gateway: PaymentGateway;
    name: string;
    description: string;
    enabled: boolean;
  }> = [
    {
      gateway: PaymentGateway.Razorpay,
      name: "Razorpay",
      description: isInr ? "UPI, QR, Card, Netbanking" : "Card only",
      enabled: true,
    },
    {
      gateway: PaymentGateway.Stripe,
      name: "Stripe",
      description: "Coming soon",
      enabled: false,
    },
    {
      gateway: PaymentGateway.Paypal,
      name: "PayPal",
      description: "Coming soon",
      enabled: false,
    },
  ];

  return (
    <div className="space-y-2.5">
      <Label>Payment Method</Label>
      <div className="grid grid-cols-3 gap-2">
        {paymentMethods.map(({ gateway, name, description, enabled }) => {
          const isSelected = enabled && selected === gateway;
          return (
            <button
              key={gateway}
              type="button"
              disabled={!enabled}
              onClick={() => enabled && onSelect(gateway)}
              className={clsx(
                "relative flex flex-col items-start gap-1 rounded-lg border p-3 text-left transition-colors",
                !enabled && "cursor-not-allowed opacity-55 bg-muted/40",
                enabled && isSelected && "border-primary bg-primary/5 ring-1 ring-primary",
                enabled && !isSelected && "border-border hover:border-primary/40 hover:bg-muted/40 cursor-pointer"
              )}
            >
              <div className="flex w-full items-center justify-between gap-1">
                {enabled ? (
                  <CreditCard className="size-4 text-primary shrink-0" />
                ) : (
                  <Lock className="size-3.5 text-muted-foreground shrink-0" />
                )}
                {isSelected && (
                  <span className="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-2.5" />
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold leading-tight">{name}</p>
              <p className="text-[11px] text-muted-foreground leading-tight">{description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

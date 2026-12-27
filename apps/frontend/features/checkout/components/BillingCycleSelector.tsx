"use client";

import { Label } from "@/common/components/ui/label";
import { formatPrice } from "@/features/subscription/components/subscription.utils";
import { PricingResponse } from "@/features/subscription/plan/types/plan.types";

type Props = {
  options: PricingResponse[];
  selectedId?: string;
  onSelect: (pricingId: string) => void;
};

export function BillingCycleSelector({ options, selectedId, onSelect }: Props) {
  return (
    <div className="space-y-2.5">
      <Label>Billing Cycle</Label>
      <div className="grid gap-2">
        {options.map((option) => {
          const selected = selectedId === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                selected
                  ? "bg-primary/12 text-foreground shadow-sm"
                  : "bg-muted/40 hover:bg-muted/70 text-foreground/90"
              }`}
            >
              <div>
                <p className="font-medium capitalize">{option.billingCycle.replace("_", " ").toLowerCase()}</p>
                <p className="text-xs text-muted-foreground">{option.validityDays} days validity</p>
              </div>
              <span className="font-semibold">{formatPrice(option.price, option.currency)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

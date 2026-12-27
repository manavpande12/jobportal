import { Check, Sparkles } from "lucide-react";

import { Badge } from "@/common/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { formatPrice } from "@/features/subscription/components/subscription.utils";
import { PlanResponse, PricingResponse } from "@/features/subscription/plan/types/plan.types";

type Props = {
  plan: PlanResponse;
  selectedPricing: PricingResponse | undefined;
};

export function CheckoutOrderSummary({ plan, selectedPricing }: Props) {
  const sortedFeatures = [...plan.features].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <Card className="bg-background! border-primary/20">
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-xl">{plan.name}</CardTitle>
          {plan.badge && (
            <Badge className="gap-1">
              {plan.highlighted && <Sparkles className="size-3" />}
              {plan.badge}
            </Badge>
          )}
        </div>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {selectedPricing && (
          <div className="rounded-lg border bg-muted/40 p-4">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Selected Billing</p>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-3xl font-bold">{formatPrice(selectedPricing.price, selectedPricing.currency)}</span>
              <span className="text-sm text-muted-foreground">
                {selectedPricing.currency} / {selectedPricing.billingCycle.replace("_", " ").toLowerCase()}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Valid for {selectedPricing.validityDays} days</p>
          </div>
        )}

        <Separator />

        <div className="space-y-3">
          <p className="text-sm font-medium">What&apos;s included</p>
          <ul className="space-y-2.5">
            {sortedFeatures.map((feature) => (
              <li key={feature.id} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{feature.featureName}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

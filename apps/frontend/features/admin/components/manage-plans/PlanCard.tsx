import { PlanResponse } from "@/features/subscription/plan/types/plan.types";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/common/components/ui/card";
import { Separator } from "@/common/components/ui/separator";
import { Check, Sparkles, Pencil } from "lucide-react";
import UpdatePlanStatus from "./UpdatePlanStatus";
import clsx from "clsx";
import { FormatRoleLabel } from "@/common/types/role.types";
import { Carousel, CarouselContent, CarouselItem } from "@/common/components/ui/carousel";

type Prop = {
  plan: PlanResponse;
  onEdit: (id: string) => void;
};

export default function PlanCard({ plan, onEdit }: Prop) {
  return (
    <Card
      className={clsx("relative flex h-128 min-w-0 flex-col bg-background rounded-2xl", {
        "border-primary ring-2 ring-primary shadow-lg shadow-primary/10": plan.highlighted,
      })}
    >
      {/* Highlight badge */}
      {plan.highlighted && (
        <Badge className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 gap-1 whitespace-nowrap">
          <Sparkles className="size-3" />
          {plan.badge || "Featured"}
        </Badge>
      )}

      {/* Highlight glow (clipped so it never causes horizontal overflow) */}
      {plan.highlighted && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute -right-20 -bottom-20 size-72 rounded-full bg-primary/10 blur-[100px]" />
        </div>
      )}

      {/* Header */}
      <CardHeader className="shrink-0 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold">{plan.name}</h3>

          <Badge variant="outline" className="shrink-0">
            {FormatRoleLabel(plan.role)}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground">{plan.description}</p>

        {/* Pricing carousel */}
        <div className="overflow-hidden">
          <Carousel className="w-full pt-2">
            <CarouselContent>
              {plan.pricingOptions.map((option) => (
                <CarouselItem key={`${option.currency}-${option.billingCycle}`} className="basis-auto">
                  <div className="flex items-baseline gap-1 pl-1 select-none">
                    <span className="text-4xl font-bold">
                      {option.currency === "INR" ? "₹" : "$"}
                      {option.price}
                    </span>
                    <span className="whitespace-nowrap text-sm text-muted-foreground">
                      {option.currency} / {option.billingCycle.replace("_", " ").toLowerCase()}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </CardHeader>

      {/* Features */}
      <CardContent className="flex min-h-0 flex-1 flex-col">
        <Separator className="mb-5 shrink-0" />

        <p className="mb-4 shrink-0 text-sm font-medium">What&apos;s included</p>

        <div className="min-h-0 flex-1 overflow-y-auto scrollbar-none">
          <ul className="space-y-3">
            {[...plan.features]
              .sort((a, b) => a.displayOrder - b.displayOrder)
              .map((feature) => (
                <li key={feature.id} className="flex items-start gap-3 text-sm">
                  <Check className={clsx("mt-0.5 size-4 shrink-0", plan.highlighted ? "text-primary" : "text-green-600")} />
                  <span>{feature.featureName}</span>
                </li>
              ))}
          </ul>
        </div>
      </CardContent>

      {/* CTA */}
      <div className="shrink-0 px-6">
        <div className={clsx("flex h-10 w-full items-center justify-center rounded-md bg-card font-medium", plan.highlighted && "bg-primary text-white")}>{plan.cta}</div>
      </div>

      {/* Admin actions */}
      <CardFooter className="relative z-10 shrink-0">
        <div className="flex w-full items-center gap-2">
          <UpdatePlanStatus id={plan.id} status={plan.status} />
          <Button variant="outline" size="icon" onClick={() => onEdit(plan.id)} title="Edit plan">
            <Pencil className="size-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import clsx from "clsx";
import { useRouter } from "next/navigation";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/common/components/ui/card";
import { Carousel, CarouselContent, CarouselItem } from "@/common/components/ui/carousel";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { useGetUser } from "@/common/hooks/useUser";
import { RoleType } from "@/common/types/role.types";
import { formatPrice } from "@/features/subscription/components/subscription.utils";
import { useGetActivePlans } from "@/features/subscription/plan/hooks/usePlan";

export const PricingClient = () => {
  const router = useRouter();
  const { data: user } = useGetUser();
  const { data: plans, isLoading } = useGetActivePlans(RoleType.JOB_SEEKER);
  const [selectedPricingByPlan, setSelectedPricingByPlan] = useState<Record<string, string>>({});

  const handleSelectPlan = (planId: string, code: string, pricingId?: string) => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (code === "FREE") {
      router.push("/job-seeker/subscriptions");
      return;
    }
    const params = new URLSearchParams({ planId });
    if (pricingId) {
      params.set("pricingId", pricingId);
    }
    router.push(`/pricing/checkout?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto h-110">
        <Skeleton className="bg-background rounded-2xl" />
        <Skeleton className="bg-background rounded-2xl" />
      </div>
    );
  }

  if (!plans || plans.length === 0) {
    return <div className="text-center text-sm text-muted-foreground">Plans are not available at this moment.</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
      {plans.map(({ id, name, code, description, pricingOptions, badge, highlighted, features, cta }) => {
        const selectedPricing =
          pricingOptions.find((option) => option.id === selectedPricingByPlan[id]) ?? pricingOptions[0];

        return (
          <Card key={id} className={`relative mt-3 bg-background flex flex-col ${highlighted ? "ring-primary! shadow-lg shadow-primary/10" : ""}`}>
            {highlighted && (
              <Badge className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 gap-1 whitespace-nowrap">
                <Sparkles className="size-3" />
                {badge}
              </Badge>
            )}
            {highlighted && <div className="absolute pointer-events-none right-0 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />}

            <CardHeader className="space-y-3">
              <div>
                <CardTitle className="flex items-center gap-2">{name}</CardTitle>
                <CardDescription className="mt-1">{description}</CardDescription>
              </div>

              {pricingOptions.length > 0 && (
                <div className="pt-1 overflow-hidden">
                  <Carousel className="w-full" opts={{ align: "start", dragFree: true }}>
                    <CarouselContent className="-ml-2.5">
                      {pricingOptions.map((option) => {
                        const isSelected = selectedPricing?.id === option.id;
                        return (
                          <CarouselItem key={option.id} className="pl-2.5 basis-[70%] sm:basis-[55%]">
                            <button
                              type="button"
                              onClick={() => setSelectedPricingByPlan((prev) => ({ ...prev, [id]: option.id }))}
                              className={clsx(
                                "w-full rounded-xl p-3.5 text-left transition-colors cursor-pointer",
                                isSelected
                                  ? "bg-primary/12 text-foreground"
                                  : "bg-muted/40 hover:bg-muted/70"
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-medium capitalize text-muted-foreground">
                                  {option.billingCycle.replace("_", " ").toLowerCase()}
                                </span>
                                {isSelected && (
                                  <span className="flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                    <Check className="size-2.5" />
                                  </span>
                                )}
                              </div>
                              <div className="mt-1.5 flex items-baseline gap-1">
                                <span className="text-2xl font-bold">{formatPrice(option.price, option.currency)}</span>
                                <span className="text-xs text-muted-foreground">{option.currency}</span>
                              </div>
                              <p className="mt-0.5 text-[11px] text-muted-foreground">
                                {option.validityDays} days validity
                              </p>
                            </button>
                          </CarouselItem>
                        );
                      })}
                    </CarouselContent>
                  </Carousel>
                </div>
              )}
            </CardHeader>

            <CardContent className="flex min-h-0 flex-1 flex-col">
              <Separator className="mb-5 shrink-0" />
              <p className="mb-4 shrink-0 text-sm font-medium">What&apos;s included</p>
              <div className="min-h-0 flex-1 overflow-y-auto scrollbar-none">
                <ul className="space-y-3">
                  {[...features]
                    .sort((a, b) => a.displayOrder - b.displayOrder)
                    .map((feature) => (
                      <li key={feature.id} className="flex items-start gap-3 text-sm">
                        <Check className={clsx("mt-0.5 size-4 shrink-0", highlighted ? "text-primary" : "text-green-600")} />
                        <span>{feature.featureName}</span>
                      </li>
                    ))}
                </ul>
              </div>
            </CardContent>

            <CardFooter>
              <Button
                className="w-full"
                variant={highlighted ? "default" : "outline"}
                onClick={() => handleSelectPlan(id, code, selectedPricing?.id)}
              >
                {cta}
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
};

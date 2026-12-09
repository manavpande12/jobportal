"use client";
import { Check, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/common/components/ui/card";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { useRouter } from "next/navigation";
import { useGetActivePlans } from "@/features/subscription/plan/hooks/usePlan";
import { Carousel, CarouselContent, CarouselItem } from "@/common/components/ui/carousel";
import { RoleType } from "@/common/types/role.types";
import clsx from "clsx";
import { Skeleton } from "@/common/components/ui/skeleton";
import { useGetUser } from "@/common/hooks/useUser";

export const PricingClient = () => {
  const router = useRouter();
  const { data: user } = useGetUser();
  const handleSelectPlan = (planId: string, code: string) => {
    if (code === "FREE" || !user) {
      router.push("/login");
      return;
    }
    const params = new URLSearchParams({ planId });
    router.push(`/pricing/checkout?${params.toString()}`);
  };
  const { data: plans, isLoading } = useGetActivePlans(RoleType.JOB_SEEKER);
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto h-110">
        <Skeleton className="bg-background rounded-2xl" />
        <Skeleton className="bg-background rounded-2xl" />
      </div>
    );
  }
  if (!plans || plans.length === 0) {
    return <div className="text-center">Plans are not available at this moment.</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
      {plans.map(({ id, name, code, description, pricingOptions, badge, highlighted, features, cta }) => (
        <Card key={id} className={`relative mt-3 bg-background flex flex-col ${highlighted ? "ring-primary! shadow-lg shadow-primary/10" : ""}`}>
          {highlighted && (
            <Badge className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 gap-1 whitespace-nowrap">
              <Sparkles className="size-3" />
              {badge}
            </Badge>
          )}
          {highlighted && <div className="absolute pointer-events-none right-0 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />}
          <CardHeader>
            <CardTitle className="flex items-center gap-2">{name}</CardTitle>
            <CardDescription>{description}</CardDescription>
            {/* Pricing carousel */}
            <div className="overflow-hidden">
              <Carousel className="w-full pt-2">
                <CarouselContent>
                  {pricingOptions.map((option) => (
                    <CarouselItem key={option.billingCycle} className="basis-auto">
                      <div className="flex items-baseline gap-1 pl-1 select-none">
                        <span className="text-4xl font-bold">${option.price}</span>
                        <span className="whitespace-nowrap text-sm text-muted-foreground">/ {option.billingCycle.replace("_", " ").toLowerCase()}</span>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </div>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col">
            <Separator className="mb-5 shrink-0" />
            <p className="mb-4 shrink-0 text-sm font-medium">What's included</p>
            <div className="min-h-0 flex-1 overflow-y-auto scrollbar-none">
              <ul className="space-y-3">
                {features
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
            <Button className="w-full" variant={highlighted ? "default" : "outline"} onClick={() => handleSelectPlan(id, code)}>
              {cta}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

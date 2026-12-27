"use client";
import { CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/common/components/ui/card";
import { useDetectedCurrency } from "@/common/hooks/useCurrency";
import { useRouter } from "next/navigation";

export default function FreeSubscriptionCard() {
  const router = useRouter();
  const { data: currencyInfo } = useDetectedCurrency();
  const symbol = currencyInfo?.symbol ?? "₹";
  return (
    <Card className="overflow-hidden bg-background!">
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Current Plan</p>
          <CardTitle className="text-2xl">Free Plan</CardTitle>
          <p className="text-sm text-muted-foreground">You are currently using the free membership.</p>
        </div>

        <Badge className="text-white">Free</Badge>
      </CardHeader>

      <CardContent className="space-y-5">
        <div>
          <span className="text-3xl font-bold">{symbol}0</span>
          <span className="ml-2 text-sm text-muted-foreground">Forever</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2 className="size-4 text-primary" />
          Access to free membership features
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t pt-4">
          <div>
            <p className="font-medium text-sm">Unlock more opportunities</p>
            <p className="text-xs text-muted-foreground">Upgrade your plan to access premium features.</p>
          </div>

          <Button onClick={() => router.push("/pricing")}>
            <Sparkles className="mr-2 size-4" />
            Explore Plans
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

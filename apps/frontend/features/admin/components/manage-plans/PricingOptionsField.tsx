import { UseFormRegister, Control, useFieldArray } from "react-hook-form";
import { Label } from "@/common/components/ui/label";
import { Input } from "@/common/components/ui/input";
import { Switch } from "@/common/components/ui/switch";
import { Carousel, CarouselContent, CarouselItem } from "@/common/components/ui/carousel";
import { BillingCycle, getBillingCycleKey } from "@/features/subscription/plan/types/plan.types";
import { PlanFormData } from "@/features/subscription/plan/schemas/plan.schema";
import clsx from "clsx";

type Props = {
  control: Control<PlanFormData>;
  register: UseFormRegister<PlanFormData>;
};

const RECURRING = [BillingCycle.Monthly, BillingCycle.Quarterly, BillingCycle.Yearly];

export default function PricingOptionsField({ control, register }: Props) {
  const { fields, replace } = useFieldArray({ control, name: "pricingOptions" });
  const isRecurring = fields.length > 2;

  const toggleRecurring = (checked: boolean) =>
    replace(
      checked
        ? (["INR", "USD"] as const).flatMap((currency) =>
            RECURRING.map((billingCycle) => ({ price: 0, currency, billingCycle }))
          )
        : [
            { price: 0, currency: "INR" as const, billingCycle: BillingCycle.OneTime },
            { price: 0, currency: "USD" as const, billingCycle: BillingCycle.OneTime },
          ]
    );

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-xs font-semibold sm:text-sm">Pricing (USD &amp; INR)</Label>

        <div className="flex items-center gap-2 text-[10px] sm:gap-3">
          <Label className={clsx("whitespace-nowrap text-xs sm:text-sm", !isRecurring ? "font-medium" : "text-muted-foreground")}>
            One-time
          </Label>
          <Switch checked={isRecurring} onCheckedChange={toggleRecurring} className="shrink-0" />
          <Label className={clsx("whitespace-nowrap text-xs sm:text-sm", isRecurring ? "font-medium" : "text-muted-foreground")}>
            Recurring
          </Label>
        </div>
      </div>

      <Carousel className="w-full">
        <CarouselContent>
          {fields.map((field, index) => (
            <CarouselItem key={field.id} className="basis-[48%]">
              <div className="space-y-2 rounded-xl border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <Label className="text-xs text-muted-foreground">{getBillingCycleKey(field.billingCycle)}</Label>
                  <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-foreground">
                    {field.currency}
                  </span>
                </div>

                <div className="relative flex items-center">
                  <span className="text-xl font-semibold text-muted-foreground sm:text-3xl">
                    {field.currency === "INR" ? "₹" : "$"}
                  </span>
                  <Input
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder="0.00"
                    className="h-auto border-0 bg-transparent! p-0 pl-1.5 text-xl! font-bold shadow-none focus-visible:ring-0 sm:text-3xl!"
                    {...register(`pricingOptions.${index}.price`, { valueAsNumber: true })}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

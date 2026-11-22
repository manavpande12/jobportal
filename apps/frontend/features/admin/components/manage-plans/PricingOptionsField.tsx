import { UseFormRegister, Control, useFieldArray } from "react-hook-form";
import { Label } from "@/common/components/ui/label";
import { Input } from "@/common/components/ui/input";
import { Switch } from "@/common/components/ui/switch";
import { Carousel, CarouselContent, CarouselItem } from "@/common/components/ui/carousel";
import { BillingCycle, getBillingCycleKey } from "@/features/plan/types/plan.types";
import { PlanFormData } from "@/features/plan/schemas/plan.schema";
import clsx from "clsx";

type Props = {
  control: Control<PlanFormData>;
  register: UseFormRegister<PlanFormData>;
};

const RECURRING = [BillingCycle.Monthly, BillingCycle.Quarterly, BillingCycle.Yearly];

export default function PricingOptionsField({ control, register }: Props) {
  const { fields, replace } = useFieldArray({ control, name: "pricingOptions" });
  const isRecurring = fields.length > 1;

  const toggleRecurring = (checked: boolean) =>
    replace(checked ? RECURRING.map((billingCycle) => ({ price: 0, billingCycle })) : [{ price: 0, billingCycle: BillingCycle.OneTime }]);

  return (
    <div className="mt-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Label className="font-semibold text-xs sm:text-sm">Pricing</Label>

        <div className="flex items-center gap-2 text-[10px] sm:gap-3">
          <Label className={clsx("whitespace-nowrap", !isRecurring ? "font-medium" : "text-muted-foreground", "text-xs sm:text-sm")}>One-time</Label>
          <Switch checked={isRecurring} onCheckedChange={toggleRecurring} className="shrink-0" />
          <Label className={clsx("whitespace-nowrap", isRecurring ? "font-medium" : "text-muted-foreground", "text-xs sm:text-sm")}>Recurring</Label>
        </div>
      </div>

      {/* Pricing carousel */}
      {/* Pricing carousel */}
      <Carousel className="w-full">
        <CarouselContent>
          {fields.map((field, index) => (
            <CarouselItem key={field.id} className="basis-[45%]">
              <div className="space-y-2 rounded-xl border bg-card p-5">
                <Label className="text-sm text-muted-foreground">{getBillingCycleKey(field.billingCycle)}</Label>

                <div className="relative flex items-center ">
                  <span className="text-2xl sm:text-4xl font-semibold text-muted-foreground">$</span>
                  <Input
                    type="number"
                    min={0}
                    step="0.01"
                    placeholder="0.00"
                    className="h-auto border-0 bg-transparent! p-0 pl-2 text-2xl! sm:text-4xl! font-bold shadow-none focus-visible:ring-0"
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

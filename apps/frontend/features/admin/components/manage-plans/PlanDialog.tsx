"use client";

import { useEffect } from "react";
import { Button } from "@/common/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/common/components/ui/dialog";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { Switch } from "@/common/components/ui/switch";
import { Textarea } from "@/common/components/ui/textarea";
import { showApiError } from "@/common/utils/show-api-error";
import { useCreatePlan, useGetPlanById, useUpdatePlan } from "@/features/subscription/plan/hooks/usePlan";
import { planDefaultValues, PlanFormData, planSchema } from "@/features/subscription/plan/schemas/plan.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { PlusCircle } from "lucide-react";
import { Controller, useForm, useWatch, FieldErrors } from "react-hook-form";
import { toast } from "sonner";
import PricingOptionsField from "./PricingOptionsField";
import FeatureOptionsField from "./FeatureOptionsField";
import { showFormError } from "@/common/utils/show-form-error";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/common/components/ui/select";
import { RoleType } from "@/common/types/role.types";

type Prop = {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: () => void;
};

export default function PlanDialog({ id, open, onOpenChange, onCreate }: Prop) {
  const isEdit = !!id;

  const { data: plan, isLoading: isFetching } = useGetPlanById(id);

  const { mutateAsync: create, isPending: isCreating } = useCreatePlan();
  const { mutateAsync: update, isPending: isUpdating } = useUpdatePlan();

  const { register, handleSubmit, control, reset, setValue } = useForm<PlanFormData>({
    resolver: zodResolver(planSchema),
    defaultValues: planDefaultValues,
  });

  const isHighlighted = useWatch({ control, name: "highlighted" });
  const loading = isCreating || isUpdating;

  // Reset when creating; populate form when editing
  useEffect(() => {
    if (!open) return;
    if (!isEdit) {
      reset(planDefaultValues);
      return;
    }
    if (plan) {
      reset({
        name: plan.name,
        code: plan.code,
        description: plan.description,
        highlighted: plan.highlighted,
        badge: plan.badge ?? "",
        cta: plan.cta,
        role: plan.role,
        features: [...plan.features]
          .sort((a, b) => a.displayOrder - b.displayOrder)
          .map(({ featureName, featureKey, featureValue, displayOrder }) => ({
            featureName,
            featureKey: featureKey ?? null,
            featureValue: featureValue ?? null,
            displayOrder,
          })),
        pricingOptions: plan.pricingOptions.map(({ price, currency, billingCycle }) => ({
          price,
          currency: currency === "USD" ? "USD" : "INR",
          billingCycle,
        })),
      });
    }
  }, [open, id, plan, isEdit, reset]);

  const onSubmit = async (data: PlanFormData) => {
    try {
      const res = isEdit ? await update({ id: id!, data }) : await create(data);
      toast.success(res.message ?? "Plan saved successfully");
      reset(planDefaultValues);
      onOpenChange(false);
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  const onInvalid = (errors: FieldErrors<PlanFormData>) => {
    toast.error(showFormError(errors));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" onClick={onCreate} className="shadow rounded-xl h-128 w-full">
          <PlusCircle className="size-12 text-muted-foreground" />
        </Button>
      </DialogTrigger>
      <DialogContent className="flex h-[calc(100dvh-2rem)] max-h-[calc(100dvh-2rem)] flex-col overflow-hidden p-3! sm:max-w-2xl sm:p-6!">
        {" "}
        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="flex min-h-0 flex-1 flex-col">
          <DialogHeader>
            <DialogTitle>{isEdit ? "Edit Plan" : "Create Plan"}</DialogTitle>
            <DialogDescription>{isEdit ? "Update your plan details and pricing." : "Create a new plan with pricing and features."}</DialogDescription>
          </DialogHeader>

          {isFetching && isEdit ? (
            <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">Loading plan...</div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col gap-6 py-4 ">
              <div className="flex items-center gap-4">
                {/* Role */}
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <Label htmlFor="role" className="shrink-0 text-xs sm:text-sm">
                    Role
                  </Label>

                  <Controller
                    name="role"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="min-w-0 flex-1 text-xs sm:text-sm h-8! sm:h-10!">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>

                        <SelectContent>
                          {Object.entries(RoleType).map(([key, value]) => (
                            <SelectItem key={key} value={value}>
                              {key.replace("_", "")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                </div>

                {/* Highlight */}
                <div className="flex shrink-0 items-center gap-2">
                  <Label htmlFor="highlighted" className="text-xs sm:text-sm h-8!">
                    Highlight
                  </Label>

                  <Controller
                    name="highlighted"
                    control={control}
                    render={({ field }) => <Switch id="highlighted" checked={field.value ?? false} onCheckedChange={field.onChange} />}
                  />
                </div>
              </div>

              <div
                className={clsx("relative flex min-h-0 flex-1 flex-col rounded-2xl border-2 bg-background p-4", {
                  "border-primary!": isHighlighted,
                })}
              >
                {/* Badge */}
                <Input
                  placeholder="Badge"
                  className={clsx("absolute! -top-4! left-1/2! z-20! -translate-x-1/2! h-8 sm:h-10 text-xs sm:text-sm max-w-44 rounded-2xl bg-card! text-center ring-0!", {
                    "bg-primary! text-white": isHighlighted,
                  })}
                  {...register("badge")}
                />

                {/* Scrollable form content */}
                <div className="min-h-0 flex-1 overflow-y-auto scrollbar-none space-y-4 pt-6">
                  <div className="flex flex-wrap gap-2">
                    <Input placeholder="Name" className="w-50 text-xs sm:text-sm border-0! bg-card outline-0! ring-0!" {...register("name")} />
                    <Input placeholder="Code" className="w-25 text-xs sm:text-sm border-0! bg-card outline-0! ring-0!" {...register("code")} />
                  </div>
                  <Textarea placeholder="Description" className="resize-none border-0! text-xs sm:text-sm bg-card outline-0! ring-0!" {...register("description")} />
                  <PricingOptionsField control={control} register={register} />
                  <FeatureOptionsField control={control} register={register} setValue={setValue} />
                </div>

                {/* Fixed bottom CTA */}
                <Input
                  placeholder="CTA"
                  className={clsx("mt-4 shrink-0 bg-card text-center text-xs sm:text-sm  h-8! sm:h-10! font-bold", {
                    "bg-primary text-white!": isHighlighted,
                  })}
                  {...register("cta")}
                />
              </div>
            </div>
          )}
          <DialogFooter className="mt-auto">
            <Button type="submit" disabled={loading || isFetching} className="text-white text-xs sm:text-sm h-8! sm:h-10!">
              {loading ? "Saving..." : isEdit ? "Update Plan" : "Create Plan"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

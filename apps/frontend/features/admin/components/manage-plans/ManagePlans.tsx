"use client";

import { useState } from "react";
import { useGetAllPlans } from "@/features/subscription/plan/hooks/usePlan";
import PlanCard from "./PlanCard";
import PlanDialog from "./PlanDialog";

export default function ManagePlans() {
  const { data: plans, isLoading } = useGetAllPlans();
  const [selectedPlanId, setSelectedPlanId] = useState<string | undefined>();
  const [open, setOpen] = useState(false);
  const handleEdit = (id: string) => {
    setSelectedPlanId(id);
    setOpen(true);
  };
  const handleCreate = () => {
    setSelectedPlanId(undefined);
    setOpen(true);
  };

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="mx-auto grid w-full max-w-380 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <PlanDialog id={selectedPlanId} open={open} onOpenChange={setOpen} onCreate={handleCreate} />

        {plans?.map((plan) => (
          <PlanCard key={plan.id} plan={plan} onEdit={handleEdit} />
        ))}
      </div>
    </div>
  );
}

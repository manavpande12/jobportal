"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/common/components/ui/select";
import { showApiError } from "@/common/utils/show-api-error";
import { useUpdatePlanStatus } from "@/features/subscription/plan/hooks/usePlan";
import { PlanStatus } from "@/features/subscription/plan/types/plan.types";
import { toast } from "sonner";

type Prop = {
  id: string;
  status: PlanStatus;
};

export default function UpdatePlanStatus({ id, status }: Prop) {
  const { mutateAsync: updateStatus, isPending } = useUpdatePlanStatus();

  const onStatusChange = async (newStatus: PlanStatus) => {
    if (newStatus === status) return;

    try {
      const res = await updateStatus({
        id,
        data: { status: newStatus },
      });

      toast.success(res.data ?? "Plan status updated successfully.");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <Select value={status} onValueChange={(value) => onStatusChange(value as PlanStatus)} disabled={isPending}>
      <SelectTrigger className="flex-1 bg-background">
        <SelectValue placeholder="Status" />
      </SelectTrigger>

      <SelectContent>
        {Object.entries(PlanStatus).map(([key, value]) => (
          <SelectItem key={key} value={value}>
            {key}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

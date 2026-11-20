import { showApiError } from "@/common/utils/show-api-error";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/common/components/ui/select";
import { useUserDeletionStatus } from "../../hooks/useAdmin";

type Prop = {
  id: string;
  deleted: boolean;
};

export default function UserDeletionUpdate({ id, deleted }: Prop) {
  const { mutateAsync: update, isPending } = useUserDeletionStatus();

  const onSelect = async (value: string) => {
    const isDeleted = value === "INACTIVE";
    if (isDeleted === deleted || isPending) return;
    try {
      const res = await update({ id, data: { deleted: isDeleted } });
      toast.success(res.message ?? "User status updated successfully.");
    } catch (err: unknown) {
      showApiError(err);
    }
  };

  return (
    <Select value={deleted ? "INACTIVE" : "ACTIVE"} onValueChange={onSelect} disabled={isPending}>
      <SelectTrigger className="h-10 w-full!">
        <SelectValue placeholder="-" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="ACTIVE">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" />
            <span>Active</span>
          </div>
        </SelectItem>
        <SelectItem value="INACTIVE">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-destructive" />
            <span>Inactive</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

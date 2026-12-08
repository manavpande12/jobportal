import { Control, UseFormRegister, useFieldArray } from "react-hook-form";
import { PlanFormData } from "@/features/subscription/plan/schemas/plan.schema";
import { Button } from "@/common/components/ui/button";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { PlusCircle, GripVertical, Trash2 } from "lucide-react";
import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Props = {
  control: Control<PlanFormData>;
  register: UseFormRegister<PlanFormData>;
};

function SortableFeature({ id, index, register, remove }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} className="flex shrink-0 items-center gap-1.5 rounded-lg border bg-card px-2 py-0.5">
      <button type="button" {...attributes} {...listeners} className="cursor-grab touch-none text-muted-foreground">
        <GripVertical className="size-3 sm:size-4" />
      </button>

      <Input
        placeholder={`Feature ${index + 1}`}
        className="h-8 border-0 bg-card! text-xs sm:text-sm! px-1 shadow-none focus-visible:ring-0"
        {...register(`features.${index}.featureName`)}
      />

      <Button type="button" variant="ghost" size="icon" className="size-8 shrink-0 text-destructive" onClick={() => remove(index)}>
        <Trash2 className="size-3 sm:size-4" />
      </Button>
    </div>
  );
}

export default function FeatureOptionsField({ control, register }: Props) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "features",
  });

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;

    const oldIndex = fields.findIndex((f) => f.id === active.id);
    const newIndex = fields.findIndex((f) => f.id === over.id);

    move(oldIndex, newIndex);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex shrink-0 items-center justify-between">
        <Label className="font-semibold text-xs sm:text-sm">Features</Label>

        <Button type="button" variant="outline" size="sm" className="text-xs! sm:text-sm!" onClick={() => append({ featureName: "", displayOrder: fields.length })}>
          <PlusCircle className="size-3 sm:size-4" />
          Add Feature
        </Button>
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">
            {fields.map((field, index) => (
              <SortableFeature key={field.id} id={field.id} index={index} register={register} remove={remove} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}

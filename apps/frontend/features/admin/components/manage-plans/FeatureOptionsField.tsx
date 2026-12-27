import { Control, Controller, UseFormRegister, UseFormSetValue, useFieldArray } from "react-hook-form";
import { PlanFormData } from "@/features/subscription/plan/schemas/plan.schema";
import { useGetAvailableFeatures } from "@/features/entitlement/hooks/useFeature";
import { FeatureDefinitionResponse } from "@/features/entitlement/types/feature.types";
import { Button } from "@/common/components/ui/button";
import { Input } from "@/common/components/ui/input";
import { Label } from "@/common/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/common/components/ui/select";
import { PlusCircle, GripVertical, Trash2 } from "lucide-react";
import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const NONE_VALUE = "__NONE__";

type Props = {
  control: Control<PlanFormData>;
  register: UseFormRegister<PlanFormData>;
  setValue: UseFormSetValue<PlanFormData>;
};

type SortableProps = {
  id: string;
  index: number;
  control: Control<PlanFormData>;
  register: UseFormRegister<PlanFormData>;
  setValue: UseFormSetValue<PlanFormData>;
  remove: (index: number) => void;
  availableFeatures: FeatureDefinitionResponse[];
};

function SortableFeature({ id, index, control, register, setValue, remove, availableFeatures }: SortableProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="flex shrink-0 flex-wrap items-center gap-1.5 rounded-lg border bg-card px-2 py-1.5"
    >
      <button type="button" {...attributes} {...listeners} className="cursor-grab touch-none text-muted-foreground">
        <GripVertical className="size-3 sm:size-4" />
      </button>

      <Input
        placeholder={`Feature ${index + 1}`}
        className="h-8 min-w-36 flex-1 border-0 bg-card! px-1 text-xs shadow-none focus-visible:ring-0 sm:text-sm!"
        {...register(`features.${index}.featureName`)}
      />

      <Controller
        name={`features.${index}.featureKey`}
        control={control}
        render={({ field }) => (
          <Select
            value={field.value ?? NONE_VALUE}
            onValueChange={(val) => {
              if (val === NONE_VALUE) {
                field.onChange(null);
                setValue(`features.${index}.featureValue`, null);
                return;
              }
              field.onChange(val);
              const def = availableFeatures.find((f) => f.featureKey === val);
              setValue(`features.${index}.featureValue`, def?.defaultValue ?? "true");
            }}
          >
            <SelectTrigger className="h-8 w-40 shrink-0 text-[11px] bg-background">
              <SelectValue placeholder="Bind feature" />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value={NONE_VALUE} className="text-xs text-muted-foreground">
                Display only
              </SelectItem>
              {availableFeatures.map((feat) => (
                <SelectItem key={feat.featureKey} value={feat.featureKey} className="text-xs">
                  {feat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      <Button type="button" variant="ghost" size="icon" className="size-8 shrink-0 text-destructive" onClick={() => remove(index)}>
        <Trash2 className="size-3 sm:size-4" />
      </Button>
    </div>
  );
}

export default function FeatureOptionsField({ control, register, setValue }: Props) {
  const { data: availableFeatures = [] } = useGetAvailableFeatures();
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
        <Label className="text-xs font-semibold sm:text-sm">Features</Label>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="text-xs! sm:text-sm!"
          onClick={() => append({ featureName: "", featureKey: null, featureValue: null, displayOrder: fields.length })}
        >
          <PlusCircle className="size-3 sm:size-4" />
          Add Feature
        </Button>
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">
            {fields.map((field, index) => (
              <SortableFeature
                key={field.id}
                id={field.id}
                index={index}
                control={control}
                register={register}
                setValue={setValue}
                remove={remove}
                availableFeatures={availableFeatures}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}

import ButtonSpinner from "@/common/components/loading/ButtonSpinner";
import { Button } from "@/common/components/ui/button";
import { Label } from "@/common/components/ui/label";
import { FileText, Trash2 } from "lucide-react";
import { formatFileSizeKb, MAX_RESUME_SIZE_KB } from "./resume.constants";

type Props = {
  inputId: string;
  selectedFile: File | null;
  hasSavedResume: boolean;
  busy: boolean;
  isDeleting: boolean;
  onDelete: () => void;
};

export function ResumeFileCard({
  inputId,
  selectedFile,
  hasSavedResume,
  busy,
  isDeleting,
  onDelete,
}: Props) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-3.5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
        <FileText className="h-5 w-5 text-primary" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">
          {selectedFile ? selectedFile.name : "Resume uploaded"}
        </p>
        <p className="text-xs text-muted-foreground">
          {selectedFile
            ? `${formatFileSizeKb(selectedFile.size)} • Ready to upload`
            : `Private PDF • Max ${MAX_RESUME_SIZE_KB} KB`}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Label
          htmlFor={inputId}
          className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border bg-background px-2.5 text-xs font-medium transition-colors hover:bg-accent"
        >
          Change
        </Label>
        {hasSavedResume && !selectedFile && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={busy}
            onClick={onDelete}
            aria-label="Remove resume"
            className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            {isDeleting ? <ButtonSpinner /> : <Trash2 className="size-3.5" />}
          </Button>
        )}
      </div>
    </div>
  );
}

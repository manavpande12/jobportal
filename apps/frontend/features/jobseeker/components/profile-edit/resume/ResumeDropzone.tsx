import { Label } from "@/common/components/ui/label";
import { Upload } from "lucide-react";
import { MAX_RESUME_SIZE_KB } from "./resume.constants";

type Props = {
  inputId: string;
};

export function ResumeDropzone({ inputId }: Props) {
  return (
    <Label
      htmlFor={inputId}
      className="group flex min-h-40 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 bg-muted/30 transition-all duration-200 hover:border-primary/40 hover:bg-muted/50"
    >
      <div className="flex flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-transform group-hover:scale-105">
          <Upload className="h-7 w-7 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">Upload your resume</p>
          <p className="text-xs text-muted-foreground">Only PDF up to {MAX_RESUME_SIZE_KB} KB</p>
        </div>
      </div>
    </Label>
  );
}

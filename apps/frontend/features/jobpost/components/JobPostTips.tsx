"use client";

import { useState } from "react";
import { CheckCircle2, Lightbulb } from "lucide-react";
import { Button } from "@/common/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/common/components/ui/popover";
import { Separator } from "@/common/components/ui/separator";
import { JobPostingTips } from "../constants/job-posting-tips";

export default function JobPostTips() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            size="icon"
            aria-label="Job posting tips"
            title="Tips for a great job post"
            className="size-13 rounded-full border border-primary/25 shadow-xl highlight-brand backdrop-blur-md transition-transform hover:scale-105"
          >
            <Lightbulb className="size-5" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          side="top"
          sideOffset={12}
          className="w-80 sm:w-96 rounded-2xl border bg-background p-5 shadow-2xl"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl highlight-brand">
                <Lightbulb className="size-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold leading-tight text-foreground">
                  Tips for a Great Post
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  Attract stronger candidates faster
                </p>
              </div>
            </div>

            <Separator />

            <div className="max-h-72 space-y-2.5 overflow-y-auto scrollbar-none">
              {JobPostingTips.map((t, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-xs leading-relaxed text-muted-foreground">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

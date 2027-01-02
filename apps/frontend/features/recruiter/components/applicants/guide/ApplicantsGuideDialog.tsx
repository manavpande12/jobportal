"use client";

import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";
import { Button } from "@/common/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/common/components/ui/dialog";
import { cn } from "@/common/lib/utils";
import { GUIDE_SLIDES } from "./guide.constants";
import { GuideSlidePreview } from "./guide-slide-preview";
import { useApplicantsGuide } from "./useApplicantsGuide";

type Props = {
  autoOpen?: boolean;
  triggerClassName?: string;
};

export function ApplicantsGuideDialog({ autoOpen = true, triggerClassName }: Props) {
  const {
    open,
    step,
    totalSteps,
    currentSlide,
    isFirst,
    isLast,
    setStep,
    openGuide,
    closeGuide,
    nextStep,
    prevStep,
  } = useApplicantsGuide(autoOpen);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={openGuide}
        aria-label="Open hiring guide"
        title="How hiring works"
        className={cn("h-10 shrink-0 gap-1.5 px-3 text-xs font-semibold", triggerClassName)}
      >
        <HelpCircle className="size-4 text-primary" />
        <span className="hidden sm:inline">Guide</span>
      </Button>

      <Dialog open={open} onOpenChange={(nextOpen) => (!nextOpen ? closeGuide() : openGuide())}>
        <DialogContent className="w-[calc(100vw-1rem)] max-w-md gap-4 rounded-2xl p-4 sm:w-full sm:p-5">
          {/* Header */}
          <DialogHeader className="space-y-1.5 text-center sm:text-center">
            <div className="flex items-center justify-center gap-2">
              <span className="highlight-brand rounded-full border border-primary/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                {currentSlide.badge}
              </span>
              <span className="text-[11px] font-medium text-muted-foreground">
                {step + 1} / {totalSteps}
              </span>
            </div>

            <DialogTitle className="text-lg font-bold tracking-tight sm:text-xl">
              {currentSlide.title}
            </DialogTitle>
            <DialogDescription className="text-xs font-medium sm:text-sm">
              {currentSlide.caption}
            </DialogDescription>
          </DialogHeader>

          {/* Centered live mini UI preview matching the real Applicant card */}
          <div className="flex min-h-40 items-center justify-center rounded-xl border bg-card/60 p-3 sm:p-4">
            <GuideSlidePreview id={currentSlide.id} />
          </div>

          <p className="text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {currentSlide.description}
          </p>

          {/* Dots + Controls */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {GUIDE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setStep(idx)}
                  aria-label={`Step ${idx + 1}: ${slide.title}`}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === step ? "w-5 bg-primary" : "w-2 bg-border hover:bg-muted-foreground/50"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {!isLast && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={closeGuide}
                  className="h-8 px-2 text-xs text-muted-foreground"
                >
                  Skip
                </Button>
              )}

              {!isFirst && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={prevStep}
                  className="h-8 gap-1 px-2.5 text-xs"
                >
                  <ArrowLeft className="size-3.5" />
                  <span className="hidden sm:inline">Back</span>
                </Button>
              )}

              <Button
                type="button"
                size="sm"
                onClick={isLast ? closeGuide : nextStep}
                className="h-8 gap-1 gradient-background px-3 text-xs font-semibold text-white hover:opacity-95 hover:text-white"
              >
                <span>{isLast ? "Got it" : "Next"}</span>
                {!isLast && <ArrowRight className="size-3.5" />}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

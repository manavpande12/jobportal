"use client";

import { useCallback, useEffect, useState } from "react";
import { GUIDE_SLIDES, GUIDE_STORAGE_KEY } from "./guide.constants";

export function useApplicantsGuide(autoOpen: boolean) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!autoOpen || typeof window === "undefined") return;
    if (!localStorage.getItem(GUIDE_STORAGE_KEY)) {
      setOpen(true);
    }
  }, [autoOpen]);

  const closeGuide = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(GUIDE_STORAGE_KEY, "true");
    }
    setOpen(false);
    setStep(0);
  }, []);

  const openGuide = useCallback(() => {
    setStep(0);
    setOpen(true);
  }, []);

  const nextStep = useCallback(() => {
    setStep((prev) => Math.min(GUIDE_SLIDES.length - 1, prev + 1));
  }, []);

  const prevStep = useCallback(() => {
    setStep((prev) => Math.max(0, prev - 1));
  }, []);

  return {
    open,
    step,
    totalSteps: GUIDE_SLIDES.length,
    currentSlide: GUIDE_SLIDES[step],
    isFirst: step === 0,
    isLast: step === GUIDE_SLIDES.length - 1,
    setOpen,
    setStep,
    openGuide,
    closeGuide,
    nextStep,
    prevStep,
  };
}

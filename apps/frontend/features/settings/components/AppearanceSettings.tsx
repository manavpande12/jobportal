"use client";

import { cn } from "@/common/lib/utils";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const THEME_OPTIONS = [
  { id: "light", label: "Light", desc: "Clean bright interface for daytime", Icon: Sun },
  { id: "dark", label: "Dark", desc: "Easy on the eyes in low light", Icon: Moon },
  { id: "system", label: "System", desc: "Automatically match your device", Icon: Monitor },
] as const;

export default function AppearanceSettings() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-foreground">Appearance</h2>
        <p className="text-sm text-muted-foreground">
          Choose how JobPortal looks across your workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {THEME_OPTIONS.map((option) => {
          const active = mounted && theme === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setTheme(option.id)}
              className={cn(
                "flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer",
                active
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                  : "bg-card/40 hover:border-primary/30 hover:bg-card"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-lg",
                    active ? "highlight-brand" : "bg-background border"
                  )}
                >
                  <option.Icon className="size-5" />
                </div>
                {active && (
                  <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" />
                  </span>
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{option.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{option.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

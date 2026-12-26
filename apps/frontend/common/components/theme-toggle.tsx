"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { cn } from "@/common/lib/utils";

type Props = {
  className?: string;
  showLabel?: boolean;
};

export default function ThemeToggle({ className, showLabel = false }: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size={showLabel ? "default" : "icon"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle theme"}
      className={cn(
        "rounded-full bg-background/80 transition-all hover:scale-95 cursor-pointer",
        showLabel ? "h-10 gap-2 px-4 font-semibold" : "size-10",
        className
      )}
    >
      {mounted ? (
        isDark ? (
          <Sun className="size-4 text-primary" />
        ) : (
          <Moon className="size-4 text-secondary" />
        )
      ) : (
        <span className="size-4" />
      )}
      {showLabel && <span>{mounted ? (isDark ? "Light Mode" : "Dark Mode") : "Theme"}</span>}
    </Button>
  );
}

"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Separator } from "@/common/components/ui/separator";
import ThemeToggle from "@/common/components/theme-toggle";
import { cn } from "@/common/lib/utils";
import { isNavRouteActive, PUBLIC_ROUTES } from "./nav.constants";

type MobileNavDrawerProps = {
  pathname: string;
  isAuthenticated: boolean;
  dashboardUrl: string;
  onClose: () => void;
};

export default function MobileNavDrawer({
  pathname,
  isAuthenticated,
  dashboardUrl,
  onClose,
}: MobileNavDrawerProps) {
  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 bg-foreground/20 backdrop-blur-[2px]"
      />
      <nav
        aria-label="Mobile navigation"
        className="relative mx-4 mt-20 flex flex-col gap-2 rounded-2xl border bg-background p-4 shadow-2xl"
      >
        {PUBLIC_ROUTES.map((item) => {
          const active = isNavRouteActive(pathname, item.url);
          return (
            <Link
              key={item.url}
              href={item.url}
              onClick={onClose}
              className={cn(
                "rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                active ? "highlight-brand" : "text-foreground hover:bg-card"
              )}
            >
              {item.label}
            </Link>
          );
        })}

        <Separator className="my-1" />

        {isAuthenticated ? (
          <Link
            href={dashboardUrl}
            onClick={onClose}
            className="flex h-10 items-center justify-center gap-1.5 rounded-xl gradient-background text-sm font-semibold text-white"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/register?role=JOB_SEEKER"
                onClick={onClose}
                className="flex h-10 items-center justify-center rounded-xl gradient-background text-sm font-semibold text-white"
              >
                Job Seeker
              </Link>
              <Link
                href="/register?role=RECRUITER"
                onClick={onClose}
                className="flex h-10 items-center justify-center rounded-xl bg-primary/10 text-sm font-semibold text-primary"
              >
                Recruiter
              </Link>
            </div>
            <Link
              href="/login"
              onClick={onClose}
              className="flex h-10 items-center justify-center rounded-xl border bg-card text-sm font-semibold text-foreground"
            >
              Sign In
            </Link>
          </div>
        )}

        <ThemeToggle showLabel className="mt-1 w-full rounded-xl" />
      </nav>
    </div>
  );
}

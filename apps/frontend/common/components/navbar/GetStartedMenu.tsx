"use client";

import Link from "next/link";
import { Briefcase, ChevronDown, UserCheck } from "lucide-react";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/common/components/ui/popover";

const OPTIONS = [
  {
    label: "Job Seeker",
    description: "Find jobs & apply in 1 click",
    href: "/register?role=JOB_SEEKER",
    icon: UserCheck,
  },
  {
    label: "Recruiter",
    description: "Post jobs & hire top candidates",
    href: "/register?role=RECRUITER",
    icon: Briefcase,
  },
];

export default function GetStartedMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label="Get started as Job Seeker or Recruiter"
        className="inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-full gradient-background px-4 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-10 sm:px-5"
      >
        <span className="sm:hidden">Sign Up</span>
        <span className="hidden sm:inline">Get Started</span>
        <ChevronDown className="size-3.5 opacity-90" />
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-64 rounded-2xl border-0 p-1.5 shadow-xl">
        <div className="flex flex-col gap-1">
          {OPTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-accent"
              >
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{item.label}</span>
                  <span className="block text-xs text-muted-foreground">{item.description}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

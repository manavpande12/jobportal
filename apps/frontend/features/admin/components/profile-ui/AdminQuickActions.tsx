"use client";

import { ArrowRight, Building2, Layers, LucideIcon, Users, Zap } from "lucide-react";
import { useRouter } from "next/navigation";

type ActionItem = {
  label: string;
  desc: string;
  Icon: LucideIcon;
  href: string;
};

const ACTIONS: ActionItem[] = [
  {
    label: "Manage Users",
    desc: "Inspect accounts, roles, and access",
    Icon: Users,
    href: "/admin/users",
  },
  {
    label: "Manage Companies",
    desc: "Verify, restore, or assign company admins",
    Icon: Building2,
    href: "/admin/companies",
  },
  {
    label: "Manage Plans",
    desc: "Configure subscription tiers & features",
    Icon: Layers,
    href: "/admin/plans",
  },
];

export default function AdminQuickActions() {
  const router = useRouter();

  return (
    <div className="flex flex-1 flex-col justify-between gap-4 rounded-xl border bg-background p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-center gap-2.5">
        <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
          <Zap className="size-4" />
        </div>
        <div>
          <h2 className="text-lg font-bold leading-tight">Quick Actions</h2>
          <p className="text-xs text-muted-foreground">Jump directly to platform administration tools</p>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
        {ACTIONS.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={() => router.push(action.href)}
            className="group relative flex min-h-36 flex-col justify-between gap-4 overflow-hidden rounded-xl border border-primary/15 bg-linear-to-br from-primary/10 via-card/70 to-background p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg cursor-pointer"
          >
            {/* Subtle Glossy Highlight + Glow */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />
            <div className="pointer-events-none absolute -bottom-16 -right-12 size-40 rounded-full bg-primary/15 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

            {/* Large Decorative Watermark Icon */}
            <action.Icon
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -right-5 size-32 text-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:text-primary/15"
            />

            <div className="relative z-10 flex w-full items-center justify-between">
              <div className="flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-background/80 shadow-sm backdrop-blur-md">
                <action.Icon className="size-6 text-primary" />
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
            </div>

            <div className="relative z-10 space-y-1">
              <p className="text-base font-bold text-foreground">{action.label}</p>
              <p className="text-xs font-medium text-muted-foreground">{action.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

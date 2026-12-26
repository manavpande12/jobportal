"use client";

import { useGetCompany } from "@/features/company/hooks/useCompany";
import { ArrowRight, BriefcaseBusiness, Lock, LucideIcon, Plus, Users, Zap } from "lucide-react";
import { useRouter } from "next/navigation";

type ActionBtnType = {
  label: string;
  desc: string;
  Icon: LucideIcon;
  disabled?: boolean;
  disabledHint?: string;
  onClick: () => void;
};

export default function ActionBtnSection() {
  const router = useRouter();
  const { data: company } = useGetCompany();

  const canPostJobs =
    Boolean(company) &&
    company?.status === "ACTIVE" &&
    company?.recruiterStatus !== "ON_HOLD";

  const postDisabledHint = !company
    ? "Add or join a company first"
    : company.recruiterStatus === "ON_HOLD"
      ? "Waiting for admin approval"
      : company.status !== "ACTIVE"
        ? `Company is ${company.status}`
        : undefined;

  const actions: ActionBtnType[] = [
    {
      label: "Post a Job",
      desc: "Create a new job opening",
      Icon: Plus,
      disabled: !canPostJobs,
      disabledHint: postDisabledHint,
      onClick: () => router.push("/recruiter/job-posts/create"),
    },
    {
      label: "Manage Jobs",
      desc: company?.companyAdmin ? "View all company jobs" : "View and manage your jobs",
      Icon: BriefcaseBusiness,
      onClick: () => router.push("/recruiter/job-posts"),
    },
    {
      label: "Applicants",
      desc: "Review incoming applications",
      Icon: Users,
      onClick: () => router.push("/recruiter/applicants"),
    },
  ];

  return (
    <div className="flex flex-1 flex-col justify-between gap-4 rounded-xl border bg-background p-5 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-center gap-2.5">
        <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
          <Zap className="size-4" />
        </div>
        <div>
          <h2 className="text-lg font-bold leading-tight">Quick Actions</h2>
          <p className="text-xs text-muted-foreground">Jump straight into your hiring workflow</p>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            disabled={action.disabled}
            onClick={action.onClick}
            className="group relative flex min-h-36 flex-col justify-between gap-4 overflow-hidden rounded-xl border border-primary/15 bg-linear-to-br from-primary/10 via-card/70 to-background p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:border-primary/15 disabled:hover:shadow-none cursor-pointer"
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
                {action.disabled ? (
                  <Lock className="size-5 text-muted-foreground" />
                ) : (
                  <action.Icon className="size-6 text-primary" />
                )}
              </div>
              {!action.disabled && (
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
              )}
            </div>

            <div className="relative z-10 space-y-1">
              <p className="text-base font-bold text-foreground">{action.label}</p>
              <p className="text-xs font-medium text-muted-foreground">
                {action.disabled ? action.disabledHint : action.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

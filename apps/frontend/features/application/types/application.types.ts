import { Skills } from "@/common/types/skills";
import { JobPostStatus } from "@/features/jobpost/types/jobpost.types";
import { CheckCircle2, Clock3, XCircle, UserRoundCheck, FileText, LucideIcon } from "lucide-react";

export enum ApplicationStatus {
  APPLIED = "APPLIED",
  UNDER_REVIEW = "UNDER_REVIEW",
  SHORTLISTED = "SHORTLISTED",
  REJECTED = "REJECTED",
  HIRED = "HIRED",
}

export type JobPostResponse = {
  id: string;
  title: string;
  companyName: string;
  companySlug: string;
  status: JobPostStatus;
  skills: Skills[];
};

export type JobSeekerResponse = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePictureUrl?: string | null;
  skills: Skills[] | null;
  headline: string | null;
  featured?: boolean;
  highlighted?: boolean;
};

export type ApplicationStatusCount = Partial<Record<ApplicationStatus, number>>;

export type ApplicationResponse = {
  id: string;
  jobPost: JobPostResponse;
  jobseeker: JobSeekerResponse;
  status: ApplicationStatus;
  appliedAt: string;
  matchedSkillsCount: number;
  totalRequiredSkills: number;
  skillMatchPercentage: number;
};

export type UpdateApplicationStatusRequest = {
  status: ApplicationStatus;
};

export type ApplicationPageRequest = {
  page?: number;
  size?: number;
  sort?: string;
};

export type JobSeekerApplicationRequest = ApplicationPageRequest & ApplicationFilterRequest;
export type RecruiterApplicationRequest = ApplicationPageRequest & ApplicationFilterRequest;

export type ApplicationFilterRequest = {
  search?: string;
  status?: ApplicationStatus;
  minSkillMatch?: number;
  featuredOnly?: boolean;
  appliedWithinDays?: number;
};

type HslColor = {
  h: number;
  s: number;
  l: number;
};

export type ApplicationStatusConfig = {
  label: string;
  className: string;
  color: HslColor;
  icon: LucideIcon;
};
export const APPLICATION_STATUS_CONFIG: Record<ApplicationStatus, ApplicationStatusConfig> = {
  [ApplicationStatus.APPLIED]: {
    label: "APPLIED",
    className:
      "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-900/50 dark:text-slate-300 dark:border-slate-700/60",
    color: { h: 215, s: 14, l: 48 },
    icon: FileText,
  },

  [ApplicationStatus.UNDER_REVIEW]: {
    label: "UNDER REVIEW",
    className:
      "bg-blue-50/70 text-blue-700/90 border-blue-200/80 dark:bg-blue-950/30 dark:text-blue-300 dark:border-blue-800/50",
    color: { h: 217, s: 42, l: 48 },
    icon: Clock3,
  },

  [ApplicationStatus.SHORTLISTED]: {
    label: "SHORTLISTED",
    className:
      "bg-emerald-50/70 text-emerald-700/90 border-emerald-200/80 dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800/50",
    color: { h: 158, s: 32, l: 42 },
    icon: UserRoundCheck,
  },

  [ApplicationStatus.REJECTED]: {
    label: "REJECTED",
    className:
      "bg-rose-50/70 text-rose-700/90 border-rose-200/80 dark:bg-rose-950/30 dark:text-rose-300 dark:border-rose-800/50",
    color: { h: 355, s: 42, l: 52 },
    icon: XCircle,
  },

  [ApplicationStatus.HIRED]: {
    label: "HIRED",
    className:
      "bg-indigo-50/70 text-indigo-700/90 border-indigo-200/80 dark:bg-indigo-950/30 dark:text-indigo-300 dark:border-indigo-800/50",
    color: { h: 245, s: 36, l: 52 },
    icon: CheckCircle2,
  },
};

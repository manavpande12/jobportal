import { Skills } from "@/common/types/skills";

export type JobSeekerProfileResponse = {
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
  resumeUrl: string;
  headline: string;
  skills: Skills[];
};

export type JobSeekerPublicProfileResponse = {
  email: string;
  firstName: string;
  lastName: string;
  resumeUrl: string | null;
  headline: string | null;
  skills: Skills[] | null;
};

export type JobSeekerProfileRequest = {
  firstName?: string;
  lastName?: string;
  resumeUrl?: string;
  headline?: string;
  skills?: number[];
};

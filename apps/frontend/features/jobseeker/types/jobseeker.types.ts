import { Skills } from "@/common/types/skills";

export type JobSeekerProfileResponse = {
  email: string;
  profilePictureUrl?: string | null;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
  resumeUrl: string;
  headline: string;
  skills: Skills[];
  featured?: boolean;
};

export type JobSeekerPublicProfileResponse = {
  email: string;
  profilePictureUrl?: string | null;
  firstName: string;
  lastName: string;
  resumeUrl: string | null;
  headline: string | null;
  skills: Skills[] | null;
  featured?: boolean;
};

export type JobSeekerProfileRequest = {
  firstName?: string;
  lastName?: string;
  resumeUrl?: string;
  headline?: string;
  skills?: number[];
};

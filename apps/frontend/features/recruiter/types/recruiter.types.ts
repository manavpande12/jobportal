import { RecruiterStatus } from "@/features/company/types/company";

export type RecruiterProfileRequest = {
  firstName?: string;
  lastName?: string;
  designation?: string;
};

export type RecruiterProfileResponse = {
  userId: string;
  companyId: string;
  email: string;
  profilePictureUrl?: string | null;
  firstName: string;
  lastName: string;
  createdAt: string;
  updatedAt: string;
  designation: string;
  status: RecruiterStatus;
  companyAdmin: boolean;
};
export type RecruiterPublicProfileResponse = {
  id: string;
  companyId: string | null;
  email: string;
  profilePictureUrl?: string | null;
  firstName: string;
  lastName: string;
  designation: string;
  companyName?: string | null;
  companySlug?: string | null;
  companyHeadline?: string | null;
  companyIndustry?: string | null;
  companyDomain?: string | null;
  companySize?: number | null;
  companyFoundedYear?: number | null;
};

import type { Metadata } from "next";
import JsonLd from "@/common/components/json-ld";
import { buildPageMetadata } from "@/common/lib/seo";
import { breadcrumbJsonLd } from "@/common/lib/structured-data";
import { getRoleById } from "@/common/services/user.service";
import { RoleType } from "@/common/types/role.types";
import { getJobSeekerPublicProfile } from "@/features/jobseeker/services/jobseeker.service";
import { getRecruiterPublicProfile } from "@/features/recruiter/services/recruiter.service";
import UserProfileView from "@/features/shared/components/UserProfileView";

type Prop = {
  params: Promise<{ id: string }>;
};

async function fetchPublicProfileMeta(id: string) {
  const roleRes = await getRoleById(id).catch(() => null);
  const role = roleRes?.data;

  if (role === RoleType.JOB_SEEKER) {
    const res = await getJobSeekerPublicProfile(id).catch(() => null);
    const profile = res?.data;
    if (!profile) return null;
    const fullName = `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim();
    return {
      name: fullName || "Candidate Profile",
      title: fullName ? `${fullName} - Candidate Profile` : "Candidate Profile",
      description:
        profile.headline ||
        `View ${fullName || "this verified candidate"}'s profile, skills, and resume on JobXpa.`,
    };
  }

  if (role === RoleType.RECRUITER) {
    const res = await getRecruiterPublicProfile(id).catch(() => null);
    const profile = res?.data;
    if (!profile) return null;
    const fullName = `${profile.firstName ?? ""} ${profile.lastName ?? ""}`.trim();
    const roleText = profile.companyName
      ? `${profile.designation || "Recruiter"} at ${profile.companyName}`
      : profile.designation || "Recruiter";
    return {
      name: fullName || "Recruiter Profile",
      title: fullName ? `${fullName} - Recruiter Profile` : "Recruiter Profile",
      description: `View ${fullName || "this recruiter"}'s profile (${roleText}) on JobXpa.`,
    };
  }

  return null;
}

export async function generateMetadata({ params }: Prop): Promise<Metadata> {
  const { id } = await params;
  const meta = await fetchPublicProfileMeta(id);

  if (!meta) {
    return buildPageMetadata({
      title: "User Profile",
      description: "View verified candidate and recruiter profiles on JobXpa.",
      path: `/profile/${id}`,
      type: "profile",
    });
  }

  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/profile/${id}`,
    type: "profile",
    image: `/og/profile/${id}`,
  });
}

export default async function UserProfilePage({ params }: Prop) {
  const { id } = await params;
  const meta = await fetchPublicProfileMeta(id);

  return (
    <div className="mt-18 flex min-h-[calc(100vh-4.5rem)] flex-col bg-card p-2 xl:p-4">
      {meta && (
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: meta.name, path: `/profile/${id}` },
          ])}
        />
      )}
      <UserProfileView id={id} />
    </div>
  );
}

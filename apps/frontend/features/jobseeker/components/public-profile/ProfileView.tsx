"use client";

import { getColorFromText, hsl } from "@/common/constants/color";
import {
  BriefcaseBusiness,
  Download,
  FileText,
  Mail,
  Share2,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useGetJobSeekerPublicProfile } from "../../hooks/useJobSeekerProfile";
import UserNotFound from "@/features/shared/components/UserNotFound";
import InitialsAvatar from "@/common/components/initials-avatar";
import InfoItem from "@/common/components/info-item";
import ProfileSection from "@/common/components/profile-section";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import Link from "next/link";
import { toast } from "sonner";
import { copyLink } from "@/common/utils/share";
import SkillBadgeList from "@/common/components/skill/SkillBadgeList";

type Prop = {
  id: string;
};

export default function ProfileView({ id }: Prop) {
  const { data, isLoading, isError } = useGetJobSeekerPublicProfile(id);

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-5">
        <Skeleton className="h-64 rounded-2xl bg-background" />
        <div className="grid gap-5 lg:grid-cols-3">
          <Skeleton className="h-56 rounded-2xl bg-background lg:col-span-2" />
          <Skeleton className="h-56 rounded-2xl bg-background" />
        </div>
      </div>
    );
  }

  if (isError || !data) return <UserNotFound />;

  const fullName = `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();
  const hslClr = hsl(getColorFromText(fullName));
  const hasSkills = Boolean(data.skills?.length);
  const hasAbout = Boolean(data.aboutMe?.trim());
  const hasResume = Boolean(data.resumeUrl);

  const handleShare = async () => {
    const copied = await copyLink(window.location.href);
    if (copied) {
      toast.success("Link copied to your clipboard.");
    } else {
      toast.error("Unable to copy link.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 space-y-5">
      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl border bg-background shadow-sm">
        <div className="relative h-36 bg-linear-to-r from-primary/15 via-primary/5 to-background sm:h-44">
          <div
            className="absolute -right-10 -top-24 size-64 rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: hslClr }}
          />
          <div
            className="absolute -bottom-24 left-1/3 size-56 rounded-full opacity-20 blur-3xl"
            style={{ backgroundColor: hslClr }}
          />
        </div>

        <div className="relative px-5 pb-6 sm:px-8">
          <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="w-fit rounded-full border-4 border-background shadow-md">
                <InitialsAvatar name={fullName} size="l" />
              </div>
              <div className="space-y-1.5 pb-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{fullName || "~"}</h1>
                <p className="text-sm text-muted-foreground sm:text-base">{data.headline || "Job Seeker"}</p>
                <Badge variant="outline" className="gap-1.5 highlight-brand border px-3 py-0.5 text-xs font-semibold">
                  <BriefcaseBusiness className="size-3.5" />
                  {data.yearsOfExperience != null
                    ? `${data.yearsOfExperience}+ Years Experience`
                    : "Fresher"}
                </Badge>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:pb-1">
              <Button asChild className="flex-1 gradient-background text-white sm:flex-none">
                <Link
                  href={data.email ? `mailto:${data.email}` : "#"}
                  onClick={(e) => !data.email && e.preventDefault()}
                >
                  <Mail className="size-4" />
                  Contact
                </Link>
              </Button>

              <Button asChild={hasResume} variant="outline" disabled={!hasResume} className="flex-1 sm:flex-none">
                {hasResume ? (
                  <Link href={data.resumeUrl!} target="_blank" rel="noopener noreferrer">
                    <Download className="size-4" />
                    Resume
                  </Link>
                ) : (
                  <span>
                    <Download className="size-4" />
                    No Resume
                  </span>
                )}
              </Button>

              <Button variant="outline" onClick={handleShare} className="flex-1 sm:flex-none">
                <Share2 className="size-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Snapshot Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem
            Icon={BriefcaseBusiness}
            title="Experience"
            size="sm"
            rounded="square"
            value={data.yearsOfExperience != null ? `${data.yearsOfExperience}+ Years` : "Fresher"}
          />
        </div>
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem
            Icon={Sparkles}
            title="Skills"
            size="sm"
            rounded="square"
            value={`${data.skills?.length ?? 0} listed`}
          />
        </div>
        <div className="rounded-xl border bg-background p-4 shadow-sm">
          <InfoItem
            Icon={FileText}
            title="Resume"
            size="sm"
            rounded="square"
            value={hasResume ? "Available" : "Not uploaded"}
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProfileSection title="About Me" icon={UserRound} empty={!hasAbout}>
            <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
              {data.aboutMe}
            </p>
          </ProfileSection>
        </div>

        <div className="flex flex-col gap-5">
          <ProfileSection title="Skills & Expertise" icon={Sparkles} empty={!hasSkills}>
            <SkillBadgeList
              emptyMessage="No skills added yet."
              skills={data.skills ?? []}
              size="lg"
            />
          </ProfileSection>

          <section className="flex flex-col gap-3 rounded-2xl border bg-background p-5 shadow-sm">
            <h2 className="text-base font-bold">Contact Details</h2>
            <Separator />
            <InfoItem
              Icon={Mail}
              title="Email"
              size="sm"
              rounded="square"
              value={
                <span className="block truncate" title={data.email}>
                  {data.email}
                </span>
              }
            />
          </section>
        </div>
      </div>
    </div>
  );
}

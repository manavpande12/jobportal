"use client";

import { getColorFromText, hsl } from "@/common/constants/color";
import { Download, FileText, Mail, Share2, Sparkles, UserRound } from "lucide-react";
import { useGetJobSeekerPublicProfile } from "../../hooks/useJobSeekerProfile";
import UserNotFound from "@/features/shared/components/UserNotFound";
import { FeaturedBadge } from "@/common/components/featured-badge";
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
          <Skeleton className="h-56 rounded-2xl bg-background" />
          <Skeleton className="h-56 rounded-2xl bg-background lg:col-span-2" />
        </div>
      </div>
    );
  }

  if (isError || !data) return <UserNotFound />;

  const fullName = `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();
  const hslClr = hsl(getColorFromText(fullName));
  const hasSkills = Boolean(data.skills?.length);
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
          <div className="-mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="w-fit rounded-full border-4 border-background shadow-md">
                <InitialsAvatar name={fullName} src={data.profilePictureUrl} size="l" />
              </div>
              <div className="space-y-1.5 pb-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{fullName || "~"}</h1>
                <p className="text-sm text-muted-foreground sm:text-base">
                  {data.headline || "Job Seeker"}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="gap-1.5 highlight-brand border px-3 py-0.5 text-xs font-semibold"
                  >
                    <UserRound className="size-3.5" />
                    Candidate
                  </Badge>
                  {data.featured && <FeaturedBadge label="Featured Candidate" className="px-3 py-0.5 text-xs" />}
                </div>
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

              <Button
                asChild={hasResume}
                variant="outline"
                disabled={!hasResume}
                className="flex-1 sm:flex-none"
              >
                {hasResume ? (
                  <Link href={data.resumeUrl!} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5">
                    <Download className="size-4" />
                    Resume
                  </Link>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Download className="size-4" />
                    Resume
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

      {/* Main Content Grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="flex flex-col gap-5">
          <ProfileSection title="Skills & Expertise" icon={Sparkles} empty={!hasSkills}>
            <SkillBadgeList
              emptyMessage="No skills added yet."
              skills={data.skills ?? []}
              size="md"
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

        <section className="flex flex-col overflow-hidden rounded-2xl border bg-background shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
                <FileText className="size-4" />
              </div>
              <h2 className="text-base font-bold">Resume</h2>
            </div>
            {hasResume && (
              <Button asChild variant="outline" size="sm" className="gap-1.5 text-xs">
                <Link href={data.resumeUrl!} target="_blank" rel="noopener noreferrer">
                  <Download className="size-3.5" />
                  Download
                </Link>
              </Button>
            )}
          </div>

          {hasResume ? (
            <iframe
              src={data.resumeUrl!}
              title={`${fullName} Resume`}
              className="h-125 w-full flex-1 border-0 bg-card/40"
            />
          ) : (
            <div className="flex min-h-64 flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
              <FileText className="size-10 text-muted-foreground" />
              <p className="text-sm font-semibold text-foreground">No resume uploaded yet</p>
              <p className="text-xs text-muted-foreground">
                This candidate hasn&apos;t attached a PDF resume.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

"use client";

import { FeaturedBadge } from "@/common/components/featured-badge";
import InfoItem from "@/common/components/info-item";
import InitialsAvatar from "@/common/components/initials-avatar";
import PdfViewer from "@/common/components/pdf-viewer/PdfViewer";
import SkillBadgeList from "@/common/components/skill/SkillBadgeList";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { copyLink } from "@/common/utils/share";
import UserNotFound from "@/features/shared/components/UserNotFound";
import { FileText, Mail, Share2, Sparkles, UserRound } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useGetJobSeekerPublicProfile } from "../../hooks/useJobSeekerProfile";

type Prop = {
  id: string;
};

export default function ProfileView({ id }: Prop) {
  const { data, isLoading, isError } = useGetJobSeekerPublicProfile(id);

  if (isLoading) {
    return (
      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 xl:h-[calc(100dvh-6.5rem)] xl:flex-none xl:flex-row">
        <div className="flex w-full shrink-0 flex-col gap-4 xl:w-80">
          <Skeleton className="h-80 rounded-xl bg-background" />
          <Skeleton className="min-h-48 flex-1 rounded-xl bg-background" />
        </div>
        <Skeleton className="min-h-96 flex-1 rounded-xl bg-background" />
      </div>
    );
  }

  if (isError || !data) return <UserNotFound />;

  const fullName = `${data.firstName ?? ""} ${data.lastName ?? ""}`.trim();
  const hasResume = Boolean(data.resumeUrl?.trim());

  const handleShare = async () => {
    const copied = await copyLink(window.location.href);
    if (copied) {
      toast.success("Link copied to your clipboard.");
    } else {
      toast.error("Unable to copy link.");
    }
  };

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-4 xl:h-[calc(100dvh-6.5rem)] xl:flex-none xl:min-h-0 xl:flex-row xl:overflow-hidden">
      {/* Left Sidebar (matches Job Seeker Dashboard) */}
      <aside className="flex w-full shrink-0 flex-col gap-4 xl:h-full xl:min-h-0 xl:w-80">
        {/* Profile Card */}
        <section className="relative flex shrink-0 flex-col overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow duration-200 hover:shadow-md">
          <div className="relative h-14 w-full bg-linear-to-br from-primary/20 via-primary/10 to-secondary/10">
            <div className="pointer-events-none absolute -top-8 -right-8 size-24 rounded-full bg-primary/20 blur-2xl" />
          </div>

          <div className="relative -mt-12 flex flex-col items-center px-4 text-center">
            <InitialsAvatar
              name={fullName || data.email}
              src={data.profilePictureUrl}
              size="l"
              className="size-24! border-4 border-background shadow-md ring-1 ring-border/50"
            />

            <h1 className="mt-2.5 text-lg font-bold leading-tight text-foreground">
              {fullName || "~"}
            </h1>

            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
              <Badge
                variant="outline"
                className="gap-1 highlight-brand border px-2 py-0.5 text-[11px] font-semibold"
              >
                <UserRound className="size-3" />
                Candidate
              </Badge>
              {data.featured && <FeaturedBadge label="Featured" className="px-2 py-0.5 text-[11px]" />}
            </div>

            <p className="mt-1.5 line-clamp-2 text-xs font-medium text-muted-foreground">
              {data.headline || "Job Seeker"}
            </p>
          </div>

          <div className="px-4 py-3">
            <Separator />
          </div>

          <div className="flex flex-col gap-2 px-4">
            <div className="min-w-0 rounded-lg border bg-card/50 px-2.5 py-2">
              <InfoItem
                Icon={Mail}
                title="Email"
                size="sm"
                value={
                  <span className="block truncate text-xs" title={data.email}>
                    {data.email || "~"}
                  </span>
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 p-4 pt-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleShare}
              className="h-9 cursor-pointer gap-1.5 text-xs font-semibold"
            >
              <Share2 className="size-3.5" />
              <span>Share</span>
            </Button>

            <Button
              asChild
              size="sm"
              className="h-9 gap-1.5 gradient-background text-xs font-semibold text-white shadow-sm hover:opacity-95 hover:text-white"
            >
              <Link
                href={data.email ? `mailto:${data.email}` : "#"}
                onClick={(e) => !data.email && e.preventDefault()}
              >
                <Mail className="size-3.5" />
                <span>Contact</span>
              </Link>
            </Button>
          </div>
        </section>

        {/* Skills Card */}
        <section className="flex min-h-0 flex-1 flex-col gap-3 rounded-xl border bg-background p-4 shadow-sm transition-shadow duration-200 hover:shadow-md">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg highlight-brand">
              <Sparkles className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold leading-tight">Skills ({data.skills?.length ?? 0})</h2>
              <p className="text-[11px] text-muted-foreground">Core strengths &amp; expertise</p>
            </div>
          </div>
          <Separator />
          <div className="flex-1 overflow-y-auto scrollbar-none">
            <SkillBadgeList
              skills={data.skills ?? []}
              emptyMessage="No skills added yet."
              size="sm"
            />
          </div>
        </section>
      </aside>

      {/* Right Resume Viewer (matches ResumePreviewCard; download lives in PdfViewer toolbar) */}
      <section className="flex h-[72dvh] min-h-96 max-h-205 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-background shadow-sm xl:h-full xl:min-h-0 xl:max-h-none">
        {hasResume ? (
          <PdfViewer url={data.resumeUrl!} title={`${fullName || "Candidate"} Resume`} />
        ) : (
          <div className="flex h-full flex-1 items-center justify-center p-6">
            <div className="relative flex aspect-1/1.414 w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-primary/25 bg-card/40 p-8 text-center">
              <div className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-primary/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 size-48 rounded-full bg-secondary/10 blur-3xl" />
              <div className="relative z-10 flex max-w-xs flex-col items-center gap-3">
                <div className="flex size-16 items-center justify-center rounded-2xl border border-primary/20 highlight-brand shadow-sm">
                  <FileText className="size-8 text-primary" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg font-bold tracking-tight text-foreground">
                    No Resume Uploaded
                  </h2>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    This candidate hasn&apos;t attached a PDF resume yet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

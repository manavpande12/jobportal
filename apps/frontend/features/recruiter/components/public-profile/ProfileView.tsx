"use client";

import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ExternalLink,
  Factory,
  Globe,
  Mail,
  Share2,
  Users,
} from "lucide-react";
import { useGetRecruiterPublicProfile } from "../../hooks/useRecruiterProfile";
import UserNotFound from "@/features/shared/components/UserNotFound";
import InitialsAvatar from "@/common/components/initials-avatar";
import InfoItem from "@/common/components/info-item";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import Link from "next/link";
import { toast } from "sonner";
import { getColorFromText, hsl } from "@/common/constants/color";
import { copyLink } from "@/common/utils/share";

type Prop = {
  id: string;
};

export default function ProfileView({ id }: Prop) {
  const { data, isLoading, isError } = useGetRecruiterPublicProfile(id);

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
      {/* Hero Header */}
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
                <InitialsAvatar name={fullName} src={data.profilePictureUrl} size="l" />
              </div>

              <div className="space-y-1.5 pb-1">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{fullName || "~"}</h1>
                <p className="text-sm text-muted-foreground sm:text-base">
                  {data.designation || "Talent Recruiter"}
                  {data.companyName ? ` at ${data.companyName}` : ""}
                </p>
                <Badge variant="outline" className="gap-1.5 highlight-brand border px-3 py-0.5 text-xs font-semibold">
                  <BriefcaseBusiness className="size-3.5" />
                  Recruiter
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
              <Button variant="outline" onClick={handleShare} className="flex-1 sm:flex-none">
                <Share2 className="size-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Recruiter Contact Card */}
        <section className="flex flex-col gap-4 rounded-2xl border bg-background p-5 shadow-sm">
          <h2 className="text-base font-bold">Contact &amp; Role</h2>
          <Separator />
          <div className="space-y-4">
            <InfoItem
              Icon={BriefcaseBusiness}
              title="Designation"
              size="sm"
              rounded="square"
              value={data.designation || "Recruiter"}
            />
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
            {data.companyName && (
              <InfoItem
                Icon={Building2}
                title="Company"
                size="sm"
                rounded="square"
                value={data.companyName}
              />
            )}
          </div>
        </section>

        {/* Affiliated Company Card */}
        <section className="flex flex-col gap-4 rounded-2xl border bg-background p-5 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
                <Building2 className="size-4" />
              </div>
              <h2 className="text-base font-bold">Affiliated Company</h2>
            </div>

            {data.companySlug && (
              <Button asChild variant="outline" size="sm" className="gap-1.5 text-xs">
                <Link href={`/companies/${data.companySlug}`}>
                  View Company
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            )}
          </div>

          <Separator />

          {data.companyName ? (
            <div className="flex flex-1 flex-col justify-between gap-5">
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-foreground">{data.companyName}</h3>
                {data.companyHeadline && (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {data.companyHeadline}
                  </p>
                )}
                {data.companyDomain && (
                  <Link
                    href={data.companyDomain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <Globe className="size-3.5" />
                    <span>{data.companyDomain}</span>
                    <ExternalLink className="size-3 opacity-70" />
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border bg-card/50 p-3">
                  <InfoItem
                    Icon={Factory}
                    title="Industry"
                    size="sm"
                    rounded="square"
                    value={data.companyIndustry || "-"}
                  />
                </div>
                <div className="rounded-xl border bg-card/50 p-3">
                  <InfoItem
                    Icon={Users}
                    title="Company Size"
                    size="sm"
                    rounded="square"
                    value={data.companySize ?? "-"}
                  />
                </div>
                <div className="rounded-xl border bg-card/50 p-3">
                  <InfoItem
                    Icon={CalendarCheck}
                    title="Founded"
                    size="sm"
                    rounded="square"
                    value={data.companyFoundedYear ?? "-"}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-card/40 py-10 text-center">
              <Building2 className="size-8 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">No company linked yet</p>
              <p className="text-xs text-muted-foreground">
                This recruiter has not associated their profile with a company.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

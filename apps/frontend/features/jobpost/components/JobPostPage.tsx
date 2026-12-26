"use client";

import RichTextViewer from "@/common/components/editor/RichTextViewer";
import InfoItem from "@/common/components/info-item";
import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/common/components/ui/dropdown-menu";
import { Separator } from "@/common/components/ui/separator";
import { Skeleton } from "@/common/components/ui/skeleton";
import { getColorFromStatus, hsl } from "@/common/constants/color";
import { renderJobIcon } from "@/common/constants/icon";
import { format } from "date-fns";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Clock,
  MoreVertical,
  Pencil,
  Sparkle,
  Trash2,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGetJobPostById } from "../hooks/useJobPost";
import JobPostDialog from "./JobPostDialog";
import JobPostStatusActions from "./JobPostStatusActions";

type Prop = {
  id: string;
};

export default function JobPostPage({ id }: Prop) {
  const { data, isLoading } = useGetJobPostById(id);
  const router = useRouter();

  if (isLoading || !data) {
    return (
      <div className="grid flex-1 grid-cols-1 gap-4 xl:h-[calc(100vh-7rem)] xl:grid-cols-12">
        <Skeleton className="h-96 rounded-2xl xl:col-span-8 xl:h-full" />
        <div className="flex flex-col gap-3 xl:col-span-4">
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="min-h-32 flex-1 rounded-2xl" />
        </div>
      </div>
    );
  }

  const clr = getColorFromStatus(data.status);
  const boxClr = {
    backgroundColor: hsl(clr, 0.08),
    borderColor: hsl(clr, 0.2),
    color: hsl(clr),
  };

  const statusBadgeClass =
    data.status === "ACTIVE"
      ? "highlight-success"
      : data.status === "DRAFT"
        ? "highlight-warning"
        : "highlight-destructive";

  const skills = data.skills ?? [];

  return (
    <div className="grid grid-cols-1 gap-4 xl:h-[calc(100vh-6rem)] xl:max-h-[calc(100vh-6rem)] xl:grid-cols-12 xl:overflow-hidden">
      {/* Left: Independently Scrollable Job Description */}
      <article className="flex min-h-0 flex-col overflow-hidden rounded-2xl border bg-background shadow-sm xl:col-span-8 xl:h-full">
        <div className="shrink-0 border-b p-4 sm:p-5">
          <div className="flex items-start gap-3.5 sm:gap-4">
            <div
              style={boxClr}
              className="flex size-14 shrink-0 items-center justify-center rounded-xl border sm:size-16"
            >
              {renderJobIcon(data.title, { className: "size-6 sm:size-7" })}
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: hsl(clr) }}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide"
                >
                  <Building2 className="size-3.5" />
                  {data.companyName}
                </span>
                <Badge
                  variant="outline"
                  className={`border text-[10px] font-semibold ${statusBadgeClass}`}
                >
                  {data.status}
                </Badge>
              </div>

              <h1 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                {data.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                {data.createdBy && (
                  <span className="inline-flex items-center gap-1">
                    <User className="size-3.5" />
                    {data.createdBy}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3.5" />
                  Created {format(new Date(data.createdAt), "dd MMM yyyy")}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Sparkle className="size-3.5" />
                  {skills.length} skills
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 p-4 sm:p-6 xl:overflow-y-auto scrollbar-none">
          <RichTextViewer html={data.description} color={hsl(clr)} />
        </div>
      </article>

      {/* Right: Non-Scrolling Dashboard Sidebar */}
      <aside className="flex min-h-0 flex-col gap-3 xl:col-span-4 xl:h-full xl:overflow-hidden">
        {/* Recruiter Actions Card */}
        <div className="shrink-0 flex flex-col gap-2.5 rounded-2xl border bg-background p-4 shadow-sm">
          <Button asChild className="h-10 w-full gap-2 gradient-background font-semibold text-white hover:opacity-95 hover:text-white">
            <Link href={`/recruiter/applicants/${data.id}`}>
              <Users className="size-4" />
              View Applicants
            </Link>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(`/recruiter/job-posts/${data.id}/edit`)}
              className="h-9 flex-1 gap-1.5 text-xs font-semibold"
            >
              <Pencil className="size-3.5" />
              Edit Post
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="size-9 shrink-0" aria-label="More actions">
                  <MoreVertical className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 text-sm!">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Actions
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <JobPostStatusActions id={data.id} status={data.status} />
                <DropdownMenuSeparator />
                <JobPostDialog
                  id={data.id}
                  trigger={
                    <DropdownMenuItem variant="destructive" onSelect={(e) => e.preventDefault()}>
                      <Trash2 className="size-4" />
                      Delete Post
                    </DropdownMenuItem>
                  }
                  action="DELETE"
                />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Overview Card */}
        <div className="shrink-0 flex flex-col gap-2.5 rounded-2xl border bg-background p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <div style={boxClr} className="flex size-8 items-center justify-center rounded-lg border">
              <BriefcaseBusiness className="size-4" />
            </div>
            <h2 className="text-sm font-bold">Overview</h2>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-2.5">
            <InfoItem
              size="sm"
              rounded="square"
              Icon={CalendarDays}
              title="Created"
              value={
                <span className="text-xs">
                  {data.createdAt ? format(new Date(data.createdAt), "dd MMM yyyy") : "—"}
                </span>
              }
              color={clr}
            />
            <InfoItem
              size="sm"
              rounded="square"
              Icon={Clock}
              title="Updated"
              value={
                <span className="text-xs">
                  {data.updatedAt ? format(new Date(data.updatedAt), "dd MMM yyyy") : "—"}
                </span>
              }
              color={clr}
            />
            {data.publishedOn && (
              <InfoItem
                size="sm"
                rounded="square"
                Icon={CalendarDays}
                title="Published"
                value={
                  <span className="text-xs">
                    {format(new Date(data.publishedOn), "dd MMM yyyy")}
                  </span>
                }
                color={clr}
              />
            )}
            {data.createdBy && (
              <InfoItem
                size="sm"
                rounded="square"
                Icon={User}
                title="Posted By"
                value={<span className="block truncate text-xs">{data.createdBy}</span>}
                color={clr}
              />
            )}
          </div>
        </div>

        {/* Required Skills Card — only inner chips scroll */}
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 rounded-2xl border bg-background p-4 shadow-sm">
          <div className="shrink-0 flex items-center gap-2">
            <div style={boxClr} className="flex size-8 items-center justify-center rounded-lg border">
              <Sparkle className="size-4" />
            </div>
            <h2 className="text-sm font-bold">Required Skills ({skills.length})</h2>
          </div>

          <Separator className="shrink-0" />

          <div className="min-h-0 flex-1 overflow-y-auto scrollbar-none">
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {skills.map((s) => (
                  <span
                    key={s.id}
                    style={boxClr}
                    className="rounded-lg border px-2.5 py-1 text-xs font-semibold"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">No skills listed.</p>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

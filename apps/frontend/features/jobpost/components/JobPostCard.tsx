"use client";

import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Card, CardContent } from "@/common/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/common/components/ui/dropdown-menu";
import { Separator } from "@/common/components/ui/separator";
import { getColorFromStatus, hsl } from "@/common/constants/color";
import { renderJobIcon } from "@/common/constants/icon";
import { getPlainText } from "@/common/utils/html";
import { format } from "date-fns";
import {
  ArrowRight,
  CalendarDays,
  Eye,
  MoreVertical,
  Pencil,
  Trash2,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { JobPostResponse } from "../types/jobpost.types";
import JobPostDialog from "./JobPostDialog";
import JobPostStatusActions from "./JobPostStatusActions";

type Prop = {
  data: JobPostResponse;
};

export default function JobPostCard({ data }: Prop) {
  const router = useRouter();
  const clr = getColorFromStatus(data.status);
  const boxClr = {
    backgroundColor: hsl(clr, 0.08),
    borderColor: hsl(clr, 0.2),
    color: hsl(clr),
  };
  const skills = data.skills ?? [];

  const dateInfo = (() => {
    switch (data.status) {
      case "ACTIVE":
        return { label: "Published", value: data.publishedOn };
      case "DRAFT":
        return { label: "Drafted", value: data.draftedOn };
      case "CLOSED":
        return { label: "Closed", value: data.closedOn };
      default:
        return { label: "Created", value: data.createdAt };
    }
  })();

  const statusBadgeClass =
    data.status === "ACTIVE"
      ? "highlight-success"
      : data.status === "DRAFT"
        ? "highlight-warning"
        : "highlight-destructive";

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden border bg-background p-0 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
      {/* Subtle Radial Glow */}
      <div
        style={{
          background: `radial-gradient(circle, ${hsl(clr, 0.2)} 0%, transparent 65%)`,
        }}
        className="pointer-events-none absolute -bottom-16 -right-12 size-44 rounded-full blur-3xl"
      />

      {/* Decorative Watermark Icon */}
      {renderJobIcon(data.title, {
        style: { color: hsl(clr, 0.07) },
        className:
          "pointer-events-none absolute -bottom-4 -right-4 size-24 transition-transform duration-300 group-hover:scale-110 sm:size-28",
      })}

      <CardContent className="relative z-10 flex h-full min-w-0 flex-col gap-2.5 p-3 sm:gap-3 sm:p-4">
        {/* Top Row: Status + Actions Dropdown */}
        <div className="flex items-center justify-between gap-2">
          <Badge variant="outline" className={`w-fit border text-[10px] font-semibold ${statusBadgeClass}`}>
            <span
              style={{ backgroundColor: hsl(clr) }}
              className="size-1.5 shrink-0 rounded-full"
            />
            {data.status}
          </Badge>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="size-7 shrink-0 text-muted-foreground hover:text-foreground">
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 text-sm!">
              <DropdownMenuLabel className="text-xs text-muted-foreground">Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push(`/recruiter/job-posts/${data.id}`)}>
                <Eye className="size-4" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push(`/recruiter/applicants/${data.id}`)}>
                <Users className="size-4" />
                View Applicants
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push(`/recruiter/job-posts/${data.id}/edit`)}>
                <Pencil className="size-4" />
                Edit Post
              </DropdownMenuItem>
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

        {/* Icon + Title + Recruiter */}
        <Link href={`/recruiter/job-posts/${data.id}`} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div
            style={boxClr}
            className="flex size-9 shrink-0 items-center justify-center rounded-xl border shadow-xs sm:size-11"
          >
            {renderJobIcon(data.title, { className: "size-4 sm:size-5" })}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="line-clamp-1 text-xs font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:line-clamp-2 sm:text-base">
              {data.title}
            </h2>
            {data.createdBy && (
              <p className="inline-flex items-center gap-1 truncate text-[10px] text-muted-foreground sm:text-xs">
                <User className="size-2.5 shrink-0 sm:size-3" />
                <span className="truncate">{data.createdBy}</span>
              </p>
            )}
          </div>
        </Link>

        {/* Description Preview */}
        <p className="line-clamp-2 text-[11px] leading-snug text-muted-foreground sm:text-xs sm:leading-relaxed">
          {getPlainText(data.description)}
        </p>

        {/* Skills: 2 on mobile, up to 4 on desktop */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1 sm:gap-1.5">
            {skills.slice(0, 4).map((s, idx) => (
              <span
                key={s.id}
                style={boxClr}
                className={`max-w-full truncate rounded-md border px-1.5 py-0.5 text-[10px] font-semibold sm:px-2 sm:text-[11px] ${
                  idx >= 2 ? "hidden sm:inline-flex" : "inline-flex"
                }`}
              >
                {s.name}
              </span>
            ))}
            {skills.length > 2 && (
              <span className="inline-flex sm:hidden rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                +{skills.length - 2}
              </span>
            )}
            {skills.length > 4 && (
              <span className="hidden sm:inline-flex rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                +{skills.length - 4}
              </span>
            )}
          </div>
        )}

        <Separator className="mt-auto" />

        {/* Footer: Status Date + View Link */}
        <div className="flex items-center justify-between gap-2 text-[10px] text-muted-foreground sm:text-xs">
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <CalendarDays className="size-3 shrink-0" />
            <span className="hidden sm:inline">{dateInfo.label}</span>
            <span className="font-semibold text-foreground">
              {dateInfo.value ? format(new Date(dateInfo.value), "dd MMM yy") : "—"}
            </span>
          </span>
          <Link
            href={`/recruiter/job-posts/${data.id}`}
            className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-foreground transition-colors hover:text-primary"
          >
            <span className="hidden sm:inline">View</span>
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

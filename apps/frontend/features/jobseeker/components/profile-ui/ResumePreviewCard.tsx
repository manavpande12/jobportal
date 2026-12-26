"use client";

import { Button } from "@/common/components/ui/button";
import { Download, ExternalLink, FileText } from "lucide-react";
import Link from "next/link";

type Props = {
  resumeUrl?: string | null;
};

export default function ResumePreviewCard({ resumeUrl }: Props) {
  const hasResume = Boolean(resumeUrl?.trim());

  if (!hasResume) {
    return (
      <div className="flex h-full flex-1 items-center justify-center rounded-xl border bg-background p-6 shadow-sm">
        <div className="relative flex aspect-1/1.414 w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-primary/25 bg-card/40 p-8 text-center">
          <div className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-primary/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 size-48 rounded-full bg-secondary/10 blur-3xl" />

          <div className="relative z-10 flex max-w-xs flex-col items-center gap-4">
            <div className="flex size-20 items-center justify-center rounded-2xl border border-primary/20 highlight-brand shadow-sm">
              <FileText className="size-10 text-primary" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Your Next Role Is Waiting
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Exciting opportunities are live right now! Upload your resume to unlock instant
                applications and stand out to top recruiters.
              </p>
              <p className="text-xs font-semibold text-primary">
                Click <span className="underline">Edit Profile</span> in the sidebar to upload your
                PDF resume.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-1 flex-col overflow-hidden rounded-xl border bg-background shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg highlight-brand">
            <FileText className="size-4" />
          </div>
          <div>
            <h2 className="text-base font-bold leading-tight">Resume Preview</h2>
            <p className="text-xs text-muted-foreground">PDF Document</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="gap-1.5 text-xs">
            <Link href={resumeUrl!} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="size-3.5" />
              Open
            </Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="gap-1.5 gradient-background text-xs text-white hover:opacity-95"
          >
            <Link href={resumeUrl!} target="_blank" rel="noopener noreferrer" download>
              <Download className="size-3.5" />
              Download
            </Link>
          </Button>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-card/40 p-4 sm:p-6">
        <div className="aspect-1/1.414 w-full max-w-2xl overflow-hidden rounded-lg border bg-background shadow-md">
          <iframe
            src={resumeUrl!}
            title="Resume PDF Preview"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

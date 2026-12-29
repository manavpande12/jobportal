import type { Metadata } from "next";
import JsonLd from "@/common/components/json-ld";
import { buildPageMetadata } from "@/common/lib/seo";
import { breadcrumbJsonLd } from "@/common/lib/structured-data";
import JobsView from "../../../features/jobs/components/JobsView";

export const metadata: Metadata = buildPageMetadata({
  title: "Browse Verified Jobs - Remote, Tech & Global Roles",
  description:
    "Search verified jobs by title and skills across top companies. Apply in one click with your resume on JobXpa - including remote, software engineering, AI, and early-access openings.",
  path: "/jobs",
  keywords: ["browse jobs", "search jobs", "remote tech jobs", "verified job listings", "apply with resume"],
});

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-card mt-15">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Jobs", path: "/jobs" },
        ])}
      />
      <div className="flex-1 min-h-0 overflow-y-auto p-2 xl:p-4">
        <JobsView />
      </div>
    </div>
  );
}

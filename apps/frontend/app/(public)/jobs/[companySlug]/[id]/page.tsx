import type { Metadata } from "next";
import JsonLd from "@/common/components/json-ld";
import { absoluteUrl, buildPageMetadata, stripHtml } from "@/common/lib/seo";
import { breadcrumbJsonLd, jobPostingJsonLd } from "@/common/lib/structured-data";
import JobDetail from "@/features/jobs/components/JobDetail";
import { getJobById } from "@/features/jobs/services/jobs.service";

type Prop = {
  params: Promise<{
    companySlug: string;
    id: string;
  }>;
};

// SEO and Social Sharing Metadata
export async function generateMetadata({ params }: Prop): Promise<Metadata> {
  const { companySlug, id } = await params;
  const response = await getJobById(id).catch(() => null);
  const job = response?.data;

  if (!job) {
    return buildPageMetadata({
      title: "Job No Longer Available",
      description: "This job posting is currently unavailable or has been closed.",
      path: `/jobs/${companySlug}/${id}`,
      noIndex: true,
    });
  }

  const title = `${job.title} at ${job.companyName}`;
  const snippet = stripHtml(job.description || "", 155);
  const description =
    snippet ||
    `Apply to ${job.title} at ${job.companyName} in one click on JobXpa.`;
  const skillKeywords = job.skills?.map((s) => s.name) ?? [];

  return buildPageMetadata({
    title,
    description,
    path: `/jobs/${companySlug}/${id}`,
    keywords: [job.title, job.companyName, `${job.title} jobs`, ...skillKeywords],
    type: "article",
    image: `/og/jobs/${id}`,
  });
}

export default async function JobPage({ params }: Prop) {
  const { companySlug, id } = await params;
  const response = await getJobById(id).catch(() => null);
  const job = response?.data;
  const pageUrl = absoluteUrl(`/jobs/${companySlug}/${id}`);

  return (
    <>
      {job && (
        <JsonLd
          data={[
            jobPostingJsonLd(job, pageUrl),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Jobs", path: "/jobs" },
              { name: job.companyName, path: `/companies/${job.slug}` },
              { name: job.title, path: `/jobs/${companySlug}/${id}` },
            ]),
          ]}
        />
      )}
      <JobDetail id={id} />
    </>
  );
}

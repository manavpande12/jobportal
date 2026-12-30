import type { MetadataRoute } from "next";
import { SITE_URL } from "@/common/lib/seo";
import type { ApiResponse, PageResponse } from "@/common/types/api.types";
import type { JobsResponse } from "@/features/jobs/types/jobs.types";

export const revalidate = 3600;

function getBackendApiUrl(): string {
  const configured = process.env.BACKEND_URL;
  if (configured && configured.startsWith("http")) {
    return `${configured.replace(/\/$/, "")}/api`;
  }
  const publicApi = process.env.NEXT_PUBLIC_API_URL;
  if (publicApi && publicApi.startsWith("http")) {
    return publicApi.replace(/\/$/, "");
  }
  return "http://localhost:8080/api";
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/jobs`,
      lastModified: now,
      changeFrequency: "hourly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/register`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/login`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Dynamically include active public jobs & companies with a strict 5s timeout
  // so builds never hang if Render is sleeping or redeploying
  try {
    const apiBase = getBackendApiUrl();
    const res = await fetch(`${apiBase}/jobs?title=&page=0&size=200`, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return staticRoutes;

    const json = (await res.json()) as ApiResponse<PageResponse<JobsResponse>>;
    const jobs = json?.data?.content ?? [];
    const seenCompanies = new Set<string>();

    const jobEntries: MetadataRoute.Sitemap = jobs.map((job) => ({
      url: `${SITE_URL}/jobs/${job.slug}/${job.id}`,
      lastModified: job.publishedOn ? new Date(job.publishedOn) : now,
      changeFrequency: "daily",
      priority: 0.8,
    }));

    const companyEntries: MetadataRoute.Sitemap = [];
    for (const job of jobs) {
      if (!job.slug || seenCompanies.has(job.slug)) continue;
      seenCompanies.add(job.slug);
      companyEntries.push({
        url: `${SITE_URL}/companies/${job.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    return [...staticRoutes, ...jobEntries, ...companyEntries];
  } catch {
    return staticRoutes;
  }
}

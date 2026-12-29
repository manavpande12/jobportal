import type { MetadataRoute } from "next";
import { SITE_URL } from "@/common/lib/seo";
import { searchJobs } from "@/features/jobs/services/jobs.service";

export const revalidate = 3600;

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

  // Dynamically include active public jobs and their company pages when backend is reachable
  try {
    const page = await searchJobs({ title: "", skillIds: [], page: 0, size: 200 });
    const jobs = page?.content ?? [];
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

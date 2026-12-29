import type { Metadata } from "next";

const DEFAULT_SITE_URL =
  process.env.NODE_ENV === "production"
    ? "https://jobxpa.com"
    : "http://localhost:3000";

export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || DEFAULT_SITE_URL).replace(/\/$/, "");
export const SITE_NAME = "JobXpa";
export const SITE_TWITTER = "@jobxpa";

export const DEFAULT_TITLE = "JobXpa - Find Verified Jobs & Apply in One Click";
export const DEFAULT_DESCRIPTION =
  "Discover verified jobs from top companies and apply in seconds with one-click resume apply. Browse remote, hybrid, software, AI, and global career opportunities on JobXpa.";

export const TRENDING_KEYWORDS = [
  "JobXpa",
  "verified jobs",
  "one-click job apply",
  "remote jobs",
  "software engineer jobs",
  "AI jobs",
  "machine learning jobs",
  "full stack developer jobs",
  "work from home jobs",
  "tech jobs",
  "startup jobs",
  "fresher jobs",
  "internships",
  "hybrid jobs",
  "product manager jobs",
  "data analyst jobs",
  "cloud engineer jobs",
  "DevOps jobs",
  "hiring now",
  "job portal",
  "fast job application",
  "featured candidate",
  "early access jobs",
];

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function stripHtml(input: string, maxLength = 160): string {
  const plain = input
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();

  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength - 1).trimEnd()}…`;
}

type BuildMetadataOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article" | "profile";
  image?: string;
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noIndex = false,
  type = "website",
  image = "/opengraph-image",
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    keywords: keywords.length ? [...new Set([...keywords, ...TRENDING_KEYWORDS])] : TRENDING_KEYWORDS,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} - ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      creator: SITE_TWITTER,
      site: SITE_TWITTER,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: false, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

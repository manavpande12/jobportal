import { SUPPORT_EMAIL } from "@/features/landing/constants/contact";
import type { CompanyPublicResponse } from "@/features/company/types/company";
import type { JobsResponse } from "@/features/jobs/types/jobs.types";
import { absoluteUrl, DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL, stripHtml } from "./seo";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/brand/jobxpa-icon-light.svg"),
    description: DEFAULT_DESCRIPTION,
    email: SUPPORT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SUPPORT_EMAIL,
      availableLanguage: ["English"],
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/jobs?title={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqJsonLd(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function jobPostingJsonLd(job: JobsResponse, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: stripHtml(job.description || job.title, 2000),
    datePosted: job.publishedOn || new Date().toISOString(),
    hiringOrganization: {
      "@type": "Organization",
      name: job.companyName,
      sameAs: absoluteUrl(`/companies/${job.slug}`),
    },
    employmentType: "FULL_TIME",
    skills: job.skills?.map((s) => s.name).join(", ") || undefined,
    url: pageUrl,
    directApply: true,
    identifier: {
      "@type": "PropertyValue",
      name: SITE_NAME,
      value: job.id,
    },
  };
}

export function companyJsonLd(company: CompanyPublicResponse, pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: pageUrl,
    description: company.headline || `${company.name} on ${SITE_NAME}`,
    industry: company.industry || undefined,
    foundingDate: company.foundedYear ? String(company.foundedYear) : undefined,
    sameAs: company.domain
      ? company.domain.startsWith("http")
        ? company.domain
        : `https://${company.domain}`
      : undefined,
    numberOfEmployees: company.companySize
      ? {
          "@type": "QuantitativeValue",
          value: company.companySize,
        }
      : undefined,
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_NAME}`,
    url: absoluteUrl("/contact"),
    description: `Reach ${SITE_NAME} support for account, job application, subscription, or recruiter enquiries.`,
    mainEntity: organizationJsonLd(),
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    description: DEFAULT_DESCRIPTION,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

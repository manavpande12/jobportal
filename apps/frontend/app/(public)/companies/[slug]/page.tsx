import type { Metadata } from "next";
import JsonLd from "@/common/components/json-ld";
import { absoluteUrl, buildPageMetadata } from "@/common/lib/seo";
import { breadcrumbJsonLd, companyJsonLd } from "@/common/lib/structured-data";
import CompanyPublicProfile from "@/features/company/components/CompanyPublicProfile";
import { getPublicCompanyBySlug } from "@/features/company/services/company.service";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const res = await getPublicCompanyBySlug(slug).catch(() => null);
  const company = res?.data;

  if (!company) {
    return buildPageMetadata({
      title: "Company Not Found",
      description: "This company profile is currently unavailable on JobXpa.",
      path: `/companies/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${company.name} - Open Positions & Company Profile`,
    description:
      company.headline ||
      `Explore open positions and verified career opportunities at ${company.name} (${company.industry}) on JobXpa.`,
    path: `/companies/${slug}`,
    keywords: [company.name, `${company.name} jobs`, `${company.name} careers`, company.industry].filter(Boolean),
    image: `/og/companies/${slug}`,
  });
}

export default async function CompanyPublicPage({ params }: Props) {
  const { slug } = await params;
  const res = await getPublicCompanyBySlug(slug).catch(() => null);
  const company = res?.data;
  const pageUrl = absoluteUrl(`/companies/${slug}`);

  return (
    <div className="mt-18 flex min-h-[calc(100vh-4.5rem)] w-full flex-col bg-card p-2 xl:p-4">
      {company && (
        <JsonLd
          data={[
            companyJsonLd(company, pageUrl),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Jobs", path: "/jobs" },
              { name: company.name, path: `/companies/${slug}` },
            ]),
          ]}
        />
      )}
      <CompanyPublicProfile slug={slug} />
    </div>
  );
}

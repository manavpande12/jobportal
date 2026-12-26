import CompanyPublicProfile from "@/features/company/components/CompanyPublicProfile";

export default async function CompanyPublicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="mx-auto w-full px-4 py-6 sm:px-6 lg:px-8">
      <CompanyPublicProfile slug={slug} />
    </div>
  );
}

import type { Metadata } from "next";
import { buildPageMetadata } from "@/common/lib/seo";
import { CheckoutClient } from "@/features/checkout/components/CheckoutClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Checkout",
  description: "Complete your JobXpa subscription securely with encrypted payment verification.",
  path: "/pricing/checkout",
  noIndex: true,
});

interface CheckoutPageProps {
  searchParams: Promise<{
    planId?: string;
    pricingId?: string;
  }>;
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const { planId, pricingId } = await searchParams;

  if (!planId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-2">
        <h1 className="text-2xl font-bold">Invalid plan selection</h1>
        <p className="text-sm text-muted-foreground">Please select a plan from the pricing page to continue.</p>
      </div>
    );
  }

  return <CheckoutClient planId={planId} initialPricingId={pricingId} />;
}

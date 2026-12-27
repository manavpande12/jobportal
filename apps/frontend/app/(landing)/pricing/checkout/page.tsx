import { CheckoutClient } from "@/features/checkout/components/CheckoutClient";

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

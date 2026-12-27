"use client";

import { useGetSubscription } from "../user-subscription/hooks/useUserSubscription";
import { SubscriptionStatus } from "../user-subscription/types/user-subscription.types";
import ActiveSubscriptionCard from "./ActiveSubscriptionCard";
import FreeSubscriptionCard from "./FreeSubscriptionCard";
import SubscriptionHistory from "./SubscriptionHistory";

export default function SubscriptionView() {
  const { data: subscriptions = [], isLoading } = useGetSubscription();
  const activeSubscription = subscriptions.find((subscription) => subscription.status === SubscriptionStatus.Active);
  const pendingSubscription = subscriptions.find((subscription) => subscription.status === SubscriptionStatus.Pending);
  const previousSubscriptions = subscriptions.filter((subscription) => subscription.status !== SubscriptionStatus.Active);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-52 rounded-xl bg-muted" />
        <div className="h-8 w-48 rounded bg-muted" />
        <div className="h-36 rounded-xl bg-muted" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="space-y-4">
        {activeSubscription ? <ActiveSubscriptionCard subscription={activeSubscription} /> : <FreeSubscriptionCard />}
        {pendingSubscription && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300">
            You have a pending subscription for <span className="font-semibold">{pendingSubscription.planName}</span>. Complete payment or cancel it below before starting a new plan.
          </div>
        )}
      </section>
      <SubscriptionHistory subscriptions={previousSubscriptions} />
    </div>
  );
}

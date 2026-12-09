"use client";

import { useGetSubscription } from "../user-subscription/hooks/useUserSubscription";
import { SubscriptionStatus } from "../user-subscription/types/user-subscription.types";
import ActiveSubscriptionCard from "./ActiveSubscriptionCard";
import FreeSubscriptionCard from "./FreeSubscriptionCard";
import SubscriptionHistory from "./SubscriptionHistory";

export default function SubscriptionView() {
  const { data: subscriptions = [], isLoading } = useGetSubscription();
  const activeSubscription = subscriptions.find((subscription) => subscription.status === SubscriptionStatus.Active);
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
      <section>{activeSubscription ? <ActiveSubscriptionCard subscription={activeSubscription} /> : <FreeSubscriptionCard />}</section>
      <SubscriptionHistory subscriptions={previousSubscriptions} />
    </div>
  );
}

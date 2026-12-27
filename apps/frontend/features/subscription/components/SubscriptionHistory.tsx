"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";

import { useCancelSubscription } from "../user-subscription/hooks/useUserSubscription";
import { SubscriptionResponse, SubscriptionStatus } from "../user-subscription/types/user-subscription.types";
import { HISTORY_FILTER_TABS, HistoryFilterValue } from "./history/history.constants";
import { SubscriptionHistoryCard } from "./history/SubscriptionHistoryCard";
import { SubscriptionHistoryEmpty } from "./history/SubscriptionHistoryEmpty";
import { SubscriptionHistoryTabs } from "./history/SubscriptionHistoryTabs";

type Props = {
  subscriptions: SubscriptionResponse[];
};

export default function SubscriptionHistory({ subscriptions }: Props) {
  const [filter, setFilter] = useState<HistoryFilterValue>("ALL");
  const { mutate: cancel, isPending } = useCancelSubscription();

  const counts = useMemo(() => {
    const map: Record<HistoryFilterValue, number> = {
      ALL: subscriptions.length,
      [SubscriptionStatus.Pending]: 0,
      [SubscriptionStatus.Active]: 0,
      [SubscriptionStatus.Expired]: 0,
      [SubscriptionStatus.Cancelled]: 0,
      [SubscriptionStatus.Failed]: 0,
    };
    for (const sub of subscriptions) {
      map[sub.status] = (map[sub.status] ?? 0) + 1;
    }
    return map;
  }, [subscriptions]);

  const filtered = useMemo(
    () => (filter === "ALL" ? subscriptions : subscriptions.filter((sub) => sub.status === filter)),
    [subscriptions, filter]
  );

  const activeTabLabel = HISTORY_FILTER_TABS.find((t) => t.value === filter)?.label;

  const handleCancelPending = (subscriptionId: string) => {
    cancel(subscriptionId, {
      onSuccess: () => toast.success("Pending subscription cancelled."),
      onError: () => toast.error("Unable to cancel subscription."),
    });
  };

  return (
    <section className="space-y-4">
      <div className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold">Subscription History</h2>
          <p className="text-sm text-muted-foreground">Filter by status and inspect your subscription cards.</p>
        </div>
        <SubscriptionHistoryTabs active={filter} onChange={setFilter} counts={counts} />
      </div>

      {filtered.length === 0 ? (
        <SubscriptionHistoryEmpty isFiltered={filter !== "ALL"} filterLabel={activeTabLabel} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((subscription) => (
            <SubscriptionHistoryCard
              key={subscription.id}
              subscription={subscription}
              isCancelling={isPending}
              onCancelPending={handleCancelPending}
            />
          ))}
        </div>
      )}
    </section>
  );
}

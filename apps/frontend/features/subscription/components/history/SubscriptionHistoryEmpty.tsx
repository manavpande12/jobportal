import { CreditCard } from "lucide-react";
import { Card, CardContent } from "@/common/components/ui/card";

type Props = {
  isFiltered: boolean;
  filterLabel?: string;
};

export function SubscriptionHistoryEmpty({ isFiltered, filterLabel }: Props) {
  return (
    <Card className="bg-background! rounded-2xl">
      <CardContent className="flex flex-col items-center justify-center gap-2 py-12 text-center">
        <div className="flex size-11 items-center justify-center rounded-full bg-muted">
          <CreditCard className="size-5 text-muted-foreground" />
        </div>
        <p className="font-medium text-sm">
          {isFiltered ? `No ${filterLabel?.toLowerCase()} subscriptions` : "No subscription history"}
        </p>
        <p className="text-xs text-muted-foreground max-w-xs">
          {isFiltered
            ? "Try selecting another status tab to view other subscriptions."
            : "Your previous and pending subscriptions will appear here."}
        </p>
      </CardContent>
    </Card>
  );
}

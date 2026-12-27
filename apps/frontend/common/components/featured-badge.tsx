import { Crown } from "lucide-react";
import { Badge } from "@/common/components/ui/badge";
import { cn } from "@/common/lib/utils";

type Props = {
  label?: string;
  className?: string;
};

export function FeaturedBadge({ label = "Featured", className }: Props) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold highlight-featured",
        className
      )}
    >
      <Crown className="size-3 shrink-0" />
      <span>{label}</span>
    </Badge>
  );
}

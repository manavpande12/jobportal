import InitialsAvatar from "@/common/components/initials-avatar";
import { DataTableColumn } from "@/common/components/data-table";
import { formatPrice, formatSubscriptionDate } from "@/features/subscription/components/subscription.utils";
import { RevenueCurrency, TopPayerResponse } from "../types/revenue.types";

export const createTopPayerColumns = (
  page: number,
  size: number,
  currency: RevenueCurrency
): DataTableColumn<TopPayerResponse>[] => [
  {
    key: "rank",
    header: "#",
    className: "text-muted-foreground w-10",
    render: (_, idx) => page * size + idx + 1,
  },
  {
    key: "user",
    header: "User",
    render: (row) => (
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={row.fullName || row.email} src={row.profilePictureUrl} size="m" />
        <div className="min-w-0">
          <p className="truncate font-semibold text-foreground">{row.fullName || "Unnamed User"}</p>
          <p className="truncate text-[11px] text-muted-foreground">{row.email}</p>
        </div>
      </div>
    ),
  },
  {
    key: "payments",
    header: "Payments",
    align: "right",
    render: (row) => row.paymentCount,
  },
  {
    key: "gross",
    header: "Gross",
    align: "right",
    className: "font-semibold",
    render: (row) => formatPrice(row.totalPaid, currency),
  },
  {
    key: "feeTax",
    header: "Fee / Tax",
    align: "right",
    className: "text-muted-foreground whitespace-nowrap",
    render: (row) => `${formatPrice(row.totalFee, currency)} / ${formatPrice(row.totalTax, currency)}`,
  },
  {
    key: "net",
    header: "Net",
    align: "right",
    className: "font-semibold text-primary",
    render: (row) => formatPrice(row.netAmount, currency),
  },
  {
    key: "lastPaid",
    header: "Last Paid",
    align: "right",
    className: "text-muted-foreground whitespace-nowrap",
    render: (row) => formatSubscriptionDate(row.lastPaidAt),
  },
];

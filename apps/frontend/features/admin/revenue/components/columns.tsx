import InitialsAvatar from "@/common/components/initials-avatar";
import { DataTableColumn } from "@/common/components/data-table";
import { formatSubscriptionDate, formatUsdPrice } from "@/features/subscription/components/subscription.utils";
import { TopPayerResponse } from "../types/revenue.types";

export const createTopPayerColumns = (page: number, size: number): DataTableColumn<TopPayerResponse>[] => [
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
        <InitialsAvatar name={row.fullName || row.email} size="m" />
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
    render: (row) => formatUsdPrice(row.totalPaid),
  },
  {
    key: "feeTax",
    header: "Fee / Tax",
    align: "right",
    className: "text-muted-foreground whitespace-nowrap",
    render: (row) => `${formatUsdPrice(row.totalFee)} / ${formatUsdPrice(row.totalTax)}`,
  },
  {
    key: "net",
    header: "Net",
    align: "right",
    className: "font-semibold text-primary",
    render: (row) => formatUsdPrice(row.netAmount),
  },
  {
    key: "lastPaid",
    header: "Last Paid",
    align: "right",
    className: "text-muted-foreground whitespace-nowrap",
    render: (row) => formatSubscriptionDate(row.lastPaidAt),
  },
];

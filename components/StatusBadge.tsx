import { Status } from "@/lib/types";

const statusConfig: Record<Status, { label: string; className: string }> = {
  proposed: {
    label: "Proposed",
    className: "bg-status-proposed text-foreground",
  },
  "in-progress": {
    label: "In Progress",
    className: "bg-status-in-progress text-white",
  },
  shipped: {
    label: "Shipped",
    className: "bg-status-shipped text-primary-foreground",
  },
};

export default function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-xs uppercase tracking-wider ${config.className}`}
    >
      {config.label}
    </span>
  );
}

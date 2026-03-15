import Link from "next/link";
import { RoadmapItem } from "@/lib/types";
import StatusBadge from "./StatusBadge";
import CategoryBadge from "./CategoryBadge";
import VoteButton from "./VoteButton";

const priorityIndicator = {
  high: "border-l-red-500",
  medium: "border-l-amber-500",
  low: "border-l-green-500",
};

export default function ItemCard({ item }: { item: RoadmapItem }) {
  return (
    <div
      className={`rounded-lg border-l-4 bg-card shadow-sm transition-shadow hover:shadow-md ${priorityIndicator[item.priority]}`}
    >
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <Link
            href={`/item/${item.slug}`}
            className="font-[family-name:var(--font-display)] text-base font-medium uppercase tracking-wide text-foreground hover:text-primary"
          >
            {item.title}
          </Link>
        </div>
        <div className="mb-3 flex flex-wrap gap-1.5">
          <StatusBadge status={item.status} />
          <CategoryBadge category={item.category} />
        </div>
        {item.tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between">
          <VoteButton
            slug={item.slug}
            initialVotes={item.votes}
            initialVoters={item.voters}
          />
          <span className="text-xs text-muted-foreground">{item.created}</span>
        </div>
      </div>
    </div>
  );
}

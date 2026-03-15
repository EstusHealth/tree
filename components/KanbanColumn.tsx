"use client";

import { useDroppable } from "@dnd-kit/core";
import { RoadmapItem, Status } from "@/lib/types";
import DraggableItemCard from "./DraggableItemCard";

const columnStyle: Record<Status, string> = {
  proposed: "border-t-status-proposed",
  "in-progress": "border-t-status-in-progress",
  shipped: "border-t-status-shipped",
};

export default function KanbanColumn({
  status,
  label,
  items,
}: {
  status: Status;
  label: string;
  items: RoadmapItem[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={`rounded-lg border-t-4 bg-secondary/30 p-4 transition-colors ${columnStyle[status]} ${
        isOver ? "bg-secondary/60" : ""
      }`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-display)] text-lg uppercase tracking-wider text-foreground">
          {label}
        </h2>
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-sm font-medium text-muted-foreground">
          {items.length}
        </span>
      </div>
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="py-8 text-center font-[family-name:var(--font-editorial)] text-sm italic text-muted-foreground">
            Nothing here yet. Time to dream something up.
          </p>
        ) : (
          items.map((item) => (
            <DraggableItemCard key={item.slug} item={item} />
          ))
        )}
      </div>
    </div>
  );
}

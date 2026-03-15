"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { RoadmapItem, Status, Category, Priority } from "@/lib/types";
import KanbanColumn from "./KanbanColumn";
import ItemCard from "./ItemCard";

type SortOption = "newest" | "votes" | "priority";

const priorityOrder: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export default function KanbanBoard({
  initialItems,
}: {
  initialItems: RoadmapItem[];
}) {
  const [items, setItems] = useState(initialItems);
  const [activeItem, setActiveItem] = useState<RoadmapItem | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<Category | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const filteredItems = items
    .filter((item) => categoryFilter === "all" || item.category === categoryFilter)
    .filter((item) => priorityFilter === "all" || item.priority === priorityFilter)
    .sort((a, b) => {
      if (sortBy === "newest")
        return new Date(b.created).getTime() - new Date(a.created).getTime();
      if (sortBy === "votes") return b.votes - a.votes;
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

  const columns: { status: Status; label: string }[] = [
    { status: "proposed", label: "Proposed" },
    { status: "in-progress", label: "In Progress" },
    { status: "shipped", label: "Shipped" },
  ];

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const item = items.find((i) => i.slug === event.active.id);
      setActiveItem(item || null);
    },
    [items]
  );

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      setActiveItem(null);
      const { active, over } = event;
      if (!over) return;

      const newStatus = over.id as Status;
      const draggedItem = items.find((i) => i.slug === active.id);
      if (!draggedItem || draggedItem.status === newStatus) return;

      setItems((prev) =>
        prev.map((i) =>
          i.slug === active.id ? { ...i, status: newStatus } : i
        )
      );

      try {
        const res = await fetch("/api/items", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug: active.id, status: newStatus }),
        });
        if (!res.ok) {
          const data = await res.json();
          if (res.status === 401) {
            alert("PIN required to change status. Please authenticate first.");
          } else {
            alert(data.error || "Failed to update status");
          }
          setItems((prev) =>
            prev.map((i) =>
              i.slug === active.id ? { ...i, status: draggedItem.status } : i
            )
          );
        }
      } catch {
        setItems((prev) =>
          prev.map((i) =>
            i.slug === active.id ? { ...i, status: draggedItem.status } : i
          )
        );
      }
    },
    [items]
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as Category | "all")}
          className="rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="clinical">Clinical</option>
          <option value="website">Website</option>
          <option value="performance-lab">Performance Lab</option>
          <option value="accelerator">Accelerator</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value as Priority | "all")}
          className="rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="votes">Most Voted</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {columns.map((col) => (
            <KanbanColumn
              key={col.status}
              status={col.status}
              label={col.label}
              items={filteredItems.filter((i) => i.status === col.status)}
            />
          ))}
        </div>
        <DragOverlay>
          {activeItem ? <ItemCard item={activeItem} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

"use client";

import { useDraggable } from "@dnd-kit/core";
import { RoadmapItem } from "@/lib/types";
import ItemCard from "./ItemCard";

export default function DraggableItemCard({ item }: { item: RoadmapItem }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: item.slug,
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`cursor-grab active:cursor-grabbing ${isDragging ? "opacity-50" : ""}`}
    >
      <ItemCard item={item} />
    </div>
  );
}

import { Category } from "@/lib/types";

const categoryConfig: Record<Category, { label: string; className: string }> = {
  clinical: {
    label: "Clinical",
    className: "border-category-clinical text-category-clinical",
  },
  website: {
    label: "Website",
    className: "border-category-website text-category-website",
  },
  "performance-lab": {
    label: "Performance Lab",
    className: "border-category-performance-lab text-category-performance-lab",
  },
  accelerator: {
    label: "Accelerator",
    className: "border-category-accelerator text-category-accelerator",
  },
};

export default function CategoryBadge({ category }: { category: Category }) {
  const config = categoryConfig[category];
  return (
    <span
      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}

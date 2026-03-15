export type Status = "proposed" | "in-progress" | "shipped";
export type Category = "clinical" | "website" | "performance-lab" | "accelerator";
export type Priority = "high" | "medium" | "low";

export interface RoadmapItemFrontmatter {
  title: string;
  slug: string;
  status: Status;
  category: Category;
  priority: Priority;
  created: string;
  updated: string;
  shipped_date: string | null;
  votes: number;
  voters: string[];
  tags: string[];
}

export interface RoadmapItem extends RoadmapItemFrontmatter {
  content: string;
  filePath: string;
}

export interface ReleaseNoteFrontmatter {
  title: string;
  date: string;
  items: string[];
}

export interface ReleaseNote extends ReleaseNoteFrontmatter {
  content: string;
  filePath: string;
}

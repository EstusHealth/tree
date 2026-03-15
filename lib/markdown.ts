import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { RoadmapItem, ReleaseNote } from "./types";

const ITEMS_DIR = path.join(process.cwd(), "content/items");
const RELEASES_DIR = path.join(process.cwd(), "content/releases");

export function getAllItems(): RoadmapItem[] {
  if (!fs.existsSync(ITEMS_DIR)) return [];
  const files = fs.readdirSync(ITEMS_DIR).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const filePath = path.join(ITEMS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    return {
      ...(data as RoadmapItem),
      content,
      filePath: `content/items/${file}`,
    };
  });
}

export function getItemBySlug(slug: string): RoadmapItem | null {
  const items = getAllItems();
  return items.find((item) => item.slug === slug) || null;
}

export function getAllReleases(): ReleaseNote[] {
  if (!fs.existsSync(RELEASES_DIR)) return [];
  const files = fs.readdirSync(RELEASES_DIR).filter((f) => f.endsWith(".md"));
  return files
    .map((file) => {
      const filePath = path.join(RELEASES_DIR, file);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);
      return {
        ...(data as ReleaseNote),
        content,
        filePath: `content/releases/${file}`,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function serializeItem(item: Omit<RoadmapItem, "filePath">): string {
  const { content, ...frontmatter } = item;
  return matter.stringify(content, frontmatter);
}

export function serializeRelease(release: Omit<ReleaseNote, "filePath">): string {
  const { content, ...frontmatter } = release;
  return matter.stringify(content, frontmatter);
}

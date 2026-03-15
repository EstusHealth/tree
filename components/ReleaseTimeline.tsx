import { ReleaseNote, RoadmapItem } from "@/lib/types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

function groupByMonth(releases: ReleaseNote[]): Record<string, ReleaseNote[]> {
  const groups: Record<string, ReleaseNote[]> = {};
  for (const release of releases) {
    const date = new Date(release.date);
    const key = date.toLocaleDateString("en-AU", {
      month: "long",
      year: "numeric",
    });
    if (!groups[key]) groups[key] = [];
    groups[key].push(release);
  }
  return groups;
}

export default function ReleaseTimeline({
  releases,
  allItems,
}: {
  releases: ReleaseNote[];
  allItems: RoadmapItem[];
}) {
  const grouped = groupByMonth(releases);

  if (releases.length === 0) {
    return (
      <p className="py-12 text-center font-[family-name:var(--font-editorial)] text-lg italic text-muted-foreground">
        No release notes yet. Ship something and tell the world about it.
      </p>
    );
  }

  return (
    <div className="space-y-12">
      {Object.entries(grouped).map(([month, monthReleases]) => (
        <div key={month}>
          <h2 className="mb-6 font-[family-name:var(--font-display)] text-2xl uppercase tracking-wider text-primary">
            {month}
          </h2>
          <div className="space-y-8">
            {monthReleases.map((release) => (
              <article
                key={release.filePath}
                className="relative rounded-lg border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-4">
                  <h3 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-wide text-foreground">
                    {release.title}
                  </h3>
                  <time className="text-sm text-muted-foreground">
                    {new Date(release.date).toLocaleDateString("en-AU", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </div>
                <div className="prose mb-4 max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {release.content}
                  </ReactMarkdown>
                </div>
                {release.items.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <h4 className="mb-2 font-[family-name:var(--font-display)] text-sm uppercase tracking-wider text-muted-foreground">
                      Related Items
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {release.items.map((slug) => {
                        const item = allItems.find((i) => i.slug === slug);
                        return (
                          <Link
                            key={slug}
                            href={`/item/${slug}`}
                            className="rounded-md bg-secondary px-3 py-1 text-sm text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            {item?.title || slug}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

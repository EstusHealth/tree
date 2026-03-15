"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthGate from "@/components/AuthGate";
import MarkdownEditor from "@/components/MarkdownEditor";
import { RoadmapItem } from "@/lib/types";

export default function NewReleasePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [content, setContent] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [shippedItems, setShippedItems] = useState<RoadmapItem[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/items")
      .then((r) => r.json())
      .then((items: RoadmapItem[]) => {
        setShippedItems(items.filter((i) => i.status === "shipped"));
      })
      .catch(() => {});
  }, []);

  function toggleItem(slug: string) {
    setSelectedItems((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/releases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          date,
          items: selectedItems,
          content,
        }),
      });

      if (res.ok) {
        router.push("/releases");
      } else {
        const data = await res.json();
        alert(data.error || "Failed to create release note");
      }
    } catch {
      alert("Failed to create release note");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <AuthGate>
          <h1 className="mb-8 font-[family-name:var(--font-display)] text-3xl uppercase tracking-wider text-foreground">
            New Release Note
          </h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="e.g. March 2026 Update"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-md border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {shippedItems.length > 0 && (
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Related Shipped Items
                </label>
                <div className="space-y-2">
                  {shippedItems.map((item) => (
                    <label
                      key={item.slug}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.slug)}
                        onChange={() => toggleItem(item.slug)}
                        className="rounded border-border"
                      />
                      <span className="text-sm text-foreground">
                        {item.title}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">
                Content
              </label>
              <MarkdownEditor value={content} onChange={setContent} />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-primary px-6 py-2 font-[family-name:var(--font-display)] uppercase tracking-wider text-primary-foreground transition-colors hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? "Publishing..." : "Publish Release Note"}
            </button>
          </form>
        </AuthGate>
      </main>
      <Footer />
    </div>
  );
}

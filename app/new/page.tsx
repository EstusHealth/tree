"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthGate from "@/components/AuthGate";
import MarkdownEditor from "@/components/MarkdownEditor";
import { Category, Priority } from "@/lib/types";

export default function NewItemPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Category>("clinical");
  const [priority, setPriority] = useState<Priority>("medium");
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);

    const tagList = tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          priority,
          tags: tagList,
          description,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/item/${data.slug}`);
      } else {
        const data = await res.json();
        alert(data.error || "Failed to create item");
      }
    } catch {
      alert("Failed to create item");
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
            New Roadmap Item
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
                placeholder="What are we building?"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                  className="w-full rounded-md border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="clinical">Clinical</option>
                  <option value="website">Website</option>
                  <option value="performance-lab">Performance Lab</option>
                  <option value="accelerator">Accelerator</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
                  className="w-full rounded-md border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">
                Tags
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full rounded-md border border-border bg-card px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="Comma separated, e.g. sleep, ndis, small-hinges"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-foreground">
                Description
              </label>
              <MarkdownEditor value={description} onChange={setDescription} />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-primary px-6 py-2 font-[family-name:var(--font-display)] uppercase tracking-wider text-primary-foreground transition-colors hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? "Creating..." : "Create Item"}
            </button>
          </form>
        </AuthGate>
      </main>
      <Footer />
    </div>
  );
}

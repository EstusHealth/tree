"use client";

import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { RoadmapItem, Status, Category, Priority } from "@/lib/types";
import MarkdownEditor from "@/components/MarkdownEditor";

export default function ItemDetailClient({ item }: { item: RoadmapItem }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [saving, setSaving] = useState(false);

  const [editTitle, setEditTitle] = useState(item.title);
  const [editStatus, setEditStatus] = useState<Status>(item.status);
  const [editCategory, setEditCategory] = useState<Category>(item.category);
  const [editPriority, setEditPriority] = useState<Priority>(item.priority);
  const [editContent, setEditContent] = useState(item.content);
  const [editTags, setEditTags] = useState(item.tags.join(", "));

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((data) => setIsAuthed(data.authenticated))
      .catch(() => {});
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      const tagList = editTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const res = await fetch("/api/items", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: item.slug,
          title: editTitle,
          status: editStatus,
          category: editCategory,
          priority: editPriority,
          content: editContent,
          tags: tagList,
        }),
      });

      if (res.ok) {
        setIsEditing(false);
        window.location.reload();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to save");
      }
    } catch {
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(newStatus: Status) {
    setSaving(true);
    try {
      const res = await fetch("/api/items", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: item.slug, status: newStatus }),
      });
      if (res.ok) {
        window.location.reload();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to update status");
      }
    } catch {
      alert("Failed to update status");
    } finally {
      setSaving(false);
    }
  }

  if (isEditing) {
    return (
      <div className="space-y-4 rounded-lg border border-border bg-card p-6">
        <div>
          <label className="mb-1 block text-sm font-medium">Title</label>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-4 py-2 focus:border-primary focus:outline-none"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Status</label>
            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value as Status)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none"
            >
              <option value="proposed">Proposed</option>
              <option value="in-progress">In Progress</option>
              <option value="shipped">Shipped</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value as Category)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none"
            >
              <option value="clinical">Clinical</option>
              <option value="website">Website</option>
              <option value="performance-lab">Performance Lab</option>
              <option value="accelerator">Accelerator</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Priority</label>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              className="w-full rounded-md border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none"
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Tags</label>
          <input
            type="text"
            value={editTags}
            onChange={(e) => setEditTags(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-4 py-2 focus:border-primary focus:outline-none"
            placeholder="Comma separated"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Description</label>
          <MarkdownEditor value={editContent} onChange={setEditContent} />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-md bg-primary px-4 py-2 font-[family-name:var(--font-display)] text-sm uppercase tracking-wider text-primary-foreground hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="rounded-md border border-border px-4 py-2 text-sm text-muted-foreground hover:bg-secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {isAuthed && (
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="rounded-md bg-primary px-4 py-2 font-[family-name:var(--font-display)] text-sm uppercase tracking-wider text-primary-foreground hover:opacity-90"
          >
            Edit
          </button>
          <select
            value={item.status}
            onChange={(e) => handleStatusChange(e.target.value as Status)}
            disabled={saving}
            className="rounded-md border border-border bg-card px-3 py-2 text-sm focus:border-primary focus:outline-none"
          >
            <option value="proposed">Proposed</option>
            <option value="in-progress">In Progress</option>
            <option value="shipped">Shipped</option>
          </select>
        </div>
      )}
      <article className="prose max-w-none rounded-lg border border-border bg-card p-6">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {item.content || "*No description yet.*"}
        </ReactMarkdown>
      </article>
    </div>
  );
}

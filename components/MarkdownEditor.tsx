"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [preview, setPreview] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setPreview(false)}
          className={`rounded px-3 py-1 text-sm ${
            !preview
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground"
          }`}
        >
          Write
        </button>
        <button
          type="button"
          onClick={() => setPreview(true)}
          className={`rounded px-3 py-1 text-sm ${
            preview
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground"
          }`}
        >
          Preview
        </button>
      </div>
      {preview ? (
        <div className="prose min-h-[200px] rounded-md border border-border bg-card p-4">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {value || "*Nothing to preview*"}
          </ReactMarkdown>
        </div>
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[200px] w-full rounded-md border border-border bg-card p-4 font-mono text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          placeholder="Write your description in markdown..."
        />
      )}
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";

function getVoterId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("estus_voter_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("estus_voter_id", id);
  }
  return id;
}

export default function VoteButton({
  slug,
  initialVotes,
  initialVoters,
}: {
  slug: string;
  initialVotes: number;
  initialVoters: string[];
}) {
  const [votes, setVotes] = useState(initialVotes);
  const [hasVoted, setHasVoted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [voterId, setVoterId] = useState("");

  useEffect(() => {
    const id = getVoterId();
    setVoterId(id);
    setHasVoted(initialVoters.includes(id));
  }, [initialVoters]);

  async function handleVote() {
    if (hasVoted || !voterId) return;

    setIsAnimating(true);
    setVotes((v) => v + 1);
    setHasVoted(true);

    setTimeout(() => setIsAnimating(false), 300);

    try {
      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, voterId }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status !== 409) {
          setVotes((v) => v - 1);
          setHasVoted(false);
        }
      } else {
        setVotes(data.votes);
      }
    } catch {
      setVotes((v) => v - 1);
      setHasVoted(false);
    }
  }

  return (
    <button
      onClick={handleVote}
      disabled={hasVoted}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all ${
        hasVoted
          ? "cursor-default border-primary/30 bg-primary/10 text-primary"
          : "border-border hover:border-primary hover:bg-primary/5 active:scale-95"
      }`}
    >
      <span
        className={`transition-transform ${isAnimating ? "scale-125" : "scale-100"}`}
      >
        &#9650;
      </span>
      <span
        className={`font-[family-name:var(--font-display)] font-medium tabular-nums ${
          isAnimating ? "scale-110" : "scale-100"
        } transition-transform`}
      >
        {votes}
      </span>
    </button>
  );
}

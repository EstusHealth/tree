"use client";

import { useState, useEffect, ReactNode } from "react";

export default function AuthGate({ children }: { children: ReactNode }) {
  const [isAuthed, setIsAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/auth")
      .then((r) => r.json())
      .then((data) => {
        setIsAuthed(data.authenticated);
        setChecking(false);
      })
      .catch(() => setChecking(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin }),
    });
    if (res.ok) {
      setIsAuthed(true);
    } else {
      setError("Invalid PIN. Try again.");
      setPin("");
    }
  }

  if (checking) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-muted-foreground">Checking access...</p>
      </div>
    );
  }

  if (!isAuthed) {
    return (
      <div className="mx-auto max-w-sm py-20">
        <div className="rounded-lg border border-border bg-card p-8 shadow-sm">
          <h2 className="mb-6 font-[family-name:var(--font-display)] text-xl uppercase tracking-wider text-primary">
            Team Access
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="pin"
                className="mb-1 block text-sm text-muted-foreground"
              >
                Enter PIN
              </label>
              <input
                id="pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                placeholder="PIN"
                autoFocus
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-md bg-primary px-4 py-2 font-[family-name:var(--font-display)] uppercase tracking-wider text-primary-foreground transition-colors hover:opacity-90"
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

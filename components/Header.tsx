"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Roadmap" },
    { href: "/releases", label: "Releases" },
    { href: "/new", label: "New Item" },
  ];

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link href="/">
              <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold uppercase tracking-widest text-primary">
                Estus Roadmap
              </h1>
            </Link>
            <p className="font-[family-name:var(--font-editorial)] text-sm italic text-muted-foreground">
              What we&apos;re building, shipping, and dreaming up.
            </p>
          </div>
          <nav className="flex gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-4 py-2 font-[family-name:var(--font-display)] text-sm uppercase tracking-wider transition-colors ${
                  pathname === link.href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

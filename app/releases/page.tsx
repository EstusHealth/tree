import { getAllReleases, getAllItems } from "@/lib/markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReleaseTimeline from "@/components/ReleaseTimeline";
import Link from "next/link";

export const revalidate = 60;

export default function ReleasesPage() {
  const releases = getAllReleases();
  const items = getAllItems();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-wider text-foreground">
            Release Notes
          </h1>
          <Link
            href="/releases/new"
            className="rounded-md bg-primary px-4 py-2 font-[family-name:var(--font-display)] text-sm uppercase tracking-wider text-primary-foreground transition-colors hover:opacity-90"
          >
            New Release
          </Link>
        </div>
        <ReleaseTimeline releases={releases} allItems={items} />
      </main>
      <Footer />
    </div>
  );
}

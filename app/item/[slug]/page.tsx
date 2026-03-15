import { notFound } from "next/navigation";
import { getAllItems, getItemBySlug } from "@/lib/markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";
import CategoryBadge from "@/components/CategoryBadge";
import VoteButton from "@/components/VoteButton";
import ItemDetailClient from "./ItemDetailClient";

export const revalidate = 60;

export async function generateStaticParams() {
  const items = getAllItems();
  return items.map((item) => ({ slug: item.slug }));
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <StatusBadge status={item.status} />
            <CategoryBadge category={item.category} />
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                item.priority === "high"
                  ? "bg-red-100 text-red-700"
                  : item.priority === "medium"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-green-100 text-green-700"
              }`}
            >
              {item.priority} priority
            </span>
          </div>
          <h1 className="mb-2 font-[family-name:var(--font-display)] text-3xl uppercase tracking-wider text-foreground">
            {item.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>Created: {item.created}</span>
            <span>Updated: {item.updated}</span>
            {item.shipped_date && <span>Shipped: {item.shipped_date}</span>}
          </div>
        </div>

        {item.tags.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-secondary px-2.5 py-1 text-sm text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mb-6">
          <VoteButton
            slug={item.slug}
            initialVotes={item.votes}
            initialVoters={item.voters}
          />
        </div>

        <ItemDetailClient item={item} />
      </main>
      <Footer />
    </div>
  );
}

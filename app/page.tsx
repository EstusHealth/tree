import { getAllItems } from "@/lib/markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import KanbanBoard from "@/components/KanbanBoard";

export const revalidate = 60;

export default function Home() {
  const items = getAllItems();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <KanbanBoard initialItems={items} />
      </main>
      <Footer />
    </div>
  );
}

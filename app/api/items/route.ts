import { NextRequest, NextResponse } from "next/server";
import { getAllItems } from "@/lib/markdown";
import { commitFile } from "@/lib/github";
import { isAuthenticated } from "@/lib/auth";
import matter from "gray-matter";

export async function GET() {
  const items = getAllItems();
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, category, priority, tags, description } = body;

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const now = new Date().toISOString().split("T")[0];
    const frontmatter = {
      title,
      slug,
      status: "proposed",
      category,
      priority,
      created: now,
      updated: now,
      shipped_date: null,
      votes: 0,
      voters: [],
      tags: tags || [],
    };

    const content = matter.stringify(description || "", frontmatter);
    const filePath = `content/items/${slug}.md`;

    await commitFile(filePath, content, `Add roadmap item: ${title}`);

    return NextResponse.json({ success: true, slug });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { slug, ...updates } = body;

    const items = getAllItems();
    const item = items.find((i) => i.slug === slug);
    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const now = new Date().toISOString().split("T")[0];
    const updated = {
      ...item,
      ...updates,
      updated: now,
    };

    if (updates.status === "shipped" && !item.shipped_date) {
      updated.shipped_date = now;
    }

    const { filePath, ...dataToSerialize } = updated;
    const content = matter.stringify(dataToSerialize.content, {
      title: dataToSerialize.title,
      slug: dataToSerialize.slug,
      status: dataToSerialize.status,
      category: dataToSerialize.category,
      priority: dataToSerialize.priority,
      created: dataToSerialize.created,
      updated: dataToSerialize.updated,
      shipped_date: dataToSerialize.shipped_date,
      votes: dataToSerialize.votes,
      voters: dataToSerialize.voters,
      tags: dataToSerialize.tags,
    });

    await commitFile(filePath, content, `Update roadmap item: ${updated.title}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

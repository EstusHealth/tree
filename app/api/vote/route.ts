import { NextRequest, NextResponse } from "next/server";
import { getAllItems } from "@/lib/markdown";
import { commitFile } from "@/lib/github";
import matter from "gray-matter";

export async function POST(request: NextRequest) {
  try {
    const { slug, voterId } = await request.json();

    if (!slug || !voterId) {
      return NextResponse.json(
        { error: "Missing slug or voterId" },
        { status: 400 }
      );
    }

    const items = getAllItems();
    const item = items.find((i) => i.slug === slug);
    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    if (item.voters.includes(voterId)) {
      return NextResponse.json(
        { error: "Already voted", votes: item.votes },
        { status: 409 }
      );
    }

    const updatedVoters = [...item.voters, voterId];
    const updatedVotes = item.votes + 1;

    const fileContent = matter.stringify(item.content, {
      title: item.title,
      slug: item.slug,
      status: item.status,
      category: item.category,
      priority: item.priority,
      created: item.created,
      updated: item.updated,
      shipped_date: item.shipped_date,
      votes: updatedVotes,
      voters: updatedVoters,
      tags: item.tags,
    });

    await commitFile(
      item.filePath,
      fileContent,
      `Vote on: ${item.title}`
    );

    return NextResponse.json({ success: true, votes: updatedVotes });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

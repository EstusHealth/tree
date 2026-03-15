import { NextRequest, NextResponse } from "next/server";
import { getAllReleases } from "@/lib/markdown";
import { commitFile } from "@/lib/github";
import { isAuthenticated } from "@/lib/auth";
import matter from "gray-matter";

export async function GET() {
  const releases = getAllReleases();
  return NextResponse.json(releases);
}

export async function POST(request: NextRequest) {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { title, date, items, content } = body;

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const frontmatter = { title, date, items: items || [] };
    const fileContent = matter.stringify(content || "", frontmatter);
    const filePath = `content/releases/${slug}.md`;

    await commitFile(filePath, fileContent, `Add release note: ${title}`);

    return NextResponse.json({ success: true, slug });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { verifyPin, isAuthenticated, getAuthCookieConfig } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { pin } = await request.json();
    if (!pin || !verifyPin(pin)) {
      return NextResponse.json({ error: "Invalid PIN" }, { status: 401 });
    }
    const response = NextResponse.json({ success: true });
    const config = getAuthCookieConfig();
    response.cookies.set(config);
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function GET() {
  const authed = await isAuthenticated();
  return NextResponse.json({ authenticated: authed });
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: "estus_auth",
    value: "",
    maxAge: 0,
    path: "/",
  });
  return response;
}

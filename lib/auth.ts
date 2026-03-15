import { cookies } from "next/headers";

const COOKIE_NAME = "estus_auth";
const COOKIE_MAX_AGE = 30 * 24 * 60 * 60; // 30 days

export function verifyPin(pin: string): boolean {
  return pin === process.env.ADMIN_PIN;
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(COOKIE_NAME);
  return authCookie?.value === "authenticated";
}

export function getAuthCookieConfig() {
  return {
    name: COOKIE_NAME,
    value: "authenticated",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  };
}

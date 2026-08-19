import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_PATHS = ["/", "/api/access", "/favicon.ico"];

export async function proxy(request: NextRequest) {
  const code = process.env.DEMO_ACCESS_CODE || "";
  if (!code || PUBLIC_PATHS.includes(request.nextUrl.pathname) || request.nextUrl.pathname.startsWith("/_next")) return NextResponse.next();
  const payload = new TextEncoder().encode(`arnork-demo:${code}`);
  const hash = await crypto.subtle.digest("SHA-256", payload);
  const expected = Array.from(new Uint8Array(hash)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  if (request.cookies.get("arnork-demo-access")?.value === expected) return NextResponse.next();
  return NextResponse.redirect(new URL("/?access=required", request.url));
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };

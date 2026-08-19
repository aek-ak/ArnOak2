import { NextResponse } from "next/server";
import { z } from "zod";
import { ACCESS_COOKIE, accessToken } from "@/lib/access";

const requestSchema = z.object({ code: z.string().min(1).max(200) });

export async function POST(request: Request) {
  const configured = process.env.DEMO_ACCESS_CODE || "";
  if (!configured) return NextResponse.json({ ok: true });
  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success || parsed.data.code !== configured) return NextResponse.json({ error: "INVALID_CODE" }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ACCESS_COOKIE, accessToken(configured), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 12, path: "/" });
  return response;
}

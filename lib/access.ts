import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ACCESS_COOKIE = "arnork-demo-access";

export function accessToken(code: string) {
  return createHash("sha256").update(`arnork-demo:${code}`).digest("hex");
}

export async function hasDemoAccess() {
  const code = process.env.DEMO_ACCESS_CODE || "";
  if (!code) return true;
  const provided = (await cookies()).get(ACCESS_COOKIE)?.value || "";
  const expected = accessToken(code);
  if (provided.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

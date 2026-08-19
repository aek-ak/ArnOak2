import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export async function GET() {
  const appEnvironment = process.env.NEXT_PUBLIC_APP_ENV || "local";
  const baseUrl = process.env.ASR_BASE_URL?.replace(/\/$/, "");
  if (!baseUrl) return NextResponse.json({ web: { ready: true, environment: appEnvironment }, storage: { ready: true, kind: "Browser" }, asr: { ready: false, status: "offline" }, practice: "Template", tts: "Device" });
  const controller = new AbortController(); const timeout = setTimeout(()=>controller.abort(),4500);
  try {
    const response = await fetch(`${baseUrl}/health`, { cache: "no-store", signal: controller.signal });
    const health = response.ok ? await response.json() : { ready: false, status: "offline" };
    return NextResponse.json({ web: { ready: true, environment: appEnvironment }, storage: { ready: true, kind: "Browser" }, asr: { ready: Boolean(health.ready), status: health.status, model: health.model, device: health.device }, practice: "Template", tts: "Device" });
  } catch { return NextResponse.json({ web: { ready: true, environment: appEnvironment }, storage: { ready: true, kind: "Browser" }, asr: { ready: false, status: "offline" }, practice: "Template", tts: "Device" }); }
  finally { clearTimeout(timeout); }
}

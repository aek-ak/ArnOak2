import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getPassage, type ReadingSession } from "@/lib/data";
import { alignTokens, calculateMetrics, difficultWords } from "@/lib/reading";

export const runtime = "nodejs";
export const maxDuration = 90;
const MAX_AUDIO_BYTES = 4_000_000;

interface AsrResponse {
  text: string;
  tokens?: string[];
  model: string;
  device: string;
  durationMs?: number;
  audioDurationMs?: number;
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const audio = form.get("audio");
    const passageId = form.get("passageId");
    if (!(audio instanceof File) || typeof passageId !== "string") return NextResponse.json({ error: "INVALID_REQUEST", message: "ไม่พบไฟล์เสียงหรือบทอ่าน" }, { status: 400 });
    if (audio.size <= 0) return NextResponse.json({ error: "EMPTY_AUDIO", message: "ยังไม่ได้ยินเสียง ลองอ่านอีกครั้งนะ" }, { status: 400 });
    if (audio.size > MAX_AUDIO_BYTES) return NextResponse.json({ error: "AUDIO_TOO_LARGE", message: "เสียงยาวเกินไปสำหรับการทดลอง ลองแบ่งเป็นช่วงสั้นลงนะ" }, { status: 413 });
    const passage = getPassage(passageId);
    if (!passage) return NextResponse.json({ error: "PASSAGE_NOT_FOUND", message: "ไม่พบบทอ่านนี้" }, { status: 404 });
    const asrBaseUrl = process.env.ASR_BASE_URL?.replace(/\/$/, "");
    const secret = process.env.ASR_SHARED_SECRET;
    if (!asrBaseUrl || !secret) return NextResponse.json({ error: "ASR_NOT_CONFIGURED", message: "ระบบฟังเสียงยังไม่ออนไลน์ เปิด Typhoon ASR ก่อนเริ่มการอ่าน" }, { status: 503 });
    const outbound = new FormData(); outbound.append("audio", audio, audio.name || "reading.webm");
    const controller = new AbortController(); const timeout = setTimeout(()=>controller.abort(),75_000);
    let asrResponse: Response;
    try { asrResponse = await fetch(`${asrBaseUrl}/transcribe`, { method: "POST", headers: { Authorization: `Bearer ${secret}` }, body: outbound, signal: controller.signal, cache: "no-store" }); }
    catch { return NextResponse.json({ error: "ASR_OFFLINE", message: "ระบบฟังเสียงยังไม่ออนไลน์ เปิด Typhoon ASR ก่อนเริ่มการอ่าน" }, { status: 503 }); }
    finally { clearTimeout(timeout); }
    if (!asrResponse.ok) {
      const status = asrResponse.status === 401 ? 502 : 503;
      return NextResponse.json({ error: "ASR_FAILED", message: asrResponse.status === 503 ? "Typhoon กำลังเริ่มทำงาน ลองอีกครั้งในอีกสักครู่" : "ระบบยังวิเคราะห์เสียงไม่ได้ ลองอีกครั้งนะ" }, { status });
    }
    const transcript = await asrResponse.json() as AsrResponse;
    if (!transcript.text || !Array.isArray(transcript.tokens)) return NextResponse.json({ error: "INVALID_ASR_RESULT", message: "Typhoon ยังส่งผลการฟังกลับมาไม่ครบ" }, { status: 502 });
    const alignment = alignTokens(passage.tokens, transcript.tokens);
    const browserDuration = Number(form.get("durationMs"));
    const durationMs = Math.min(60_000, Math.max(900, transcript.audioDurationMs || (Number.isFinite(browserDuration) ? browserDuration : 60_000)));
    const session: ReadingSession = {
      id: randomUUID(), studentId: "browser", passageId: passage.id, transcript: transcript.text,
      alignment, metrics: calculateMetrics(alignment, durationMs), difficultWords: difficultWords(alignment), durationMs,
      createdAt: new Date().toISOString(), source: "real", model: transcript.model, device: transcript.device,
    };
    return NextResponse.json({ session }, { headers: { "cache-control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "ANALYSIS_FAILED", message: "วิเคราะห์เสียงไม่สำเร็จ ลองใหม่อีกครั้งนะ" }, { status: 500 });
  }
}

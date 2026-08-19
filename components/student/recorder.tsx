"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, LoaderCircle, Mic, Square } from "lucide-react";
import { browserSessionRepository, getCurrentStudentId } from "@/lib/storage";
import type { ReadingSession } from "@/lib/data";

type Phase = "idle" | "recording" | "processing" | "error" | "offline";
const processLabels = ["กำลังส่งเสียง...", "กำลังฟังเสียงของหนู...", "กำลังเทียบคำ...", "เตรียมผลการอ่าน..."];
const MAX_BYTES = 4_000_000;

export function Recorder({ passageId }: { passageId: string }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState("");
  const [processIndex, setProcessIndex] = useState(0);
  const [levels, setLevels] = useState<number[]>(Array(18).fill(8));
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const startedRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const animationRef = useRef<number | null>(null);

  const cleanup = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);
  useEffect(() => cleanup, [cleanup]);
  useEffect(() => { if (phase !== "processing") return; const id = setInterval(()=>setProcessIndex((value)=>Math.min(value+1,processLabels.length-1)),1400); return()=>clearInterval(id); }, [phase]);

  const analyze = async (blob: Blob, durationMs: number) => {
    if (durationMs < 900 || blob.size < 800) throw new Error("เสียงสั้นเกินไป ลองอ่านอย่างน้อยหนึ่งประโยคนะ");
    if (blob.size > MAX_BYTES) throw new Error("เสียงยาวเกินไปสำหรับการทดลอง ลองแบ่งเป็นช่วงสั้นลงนะ");
    setPhase("processing"); setProcessIndex(0);
    const form = new FormData(); form.append("audio", blob, `reading.${blob.type.includes("mp4") ? "m4a" : "webm"}`); form.append("passageId", passageId); form.append("durationMs", String(durationMs));
    const response = await fetch("/api/reading/analyze", { method: "POST", body: form });
    const payload = await response.json().catch(()=>({ error: "ระบบยังวิเคราะห์เสียงไม่ได้" }));
    if (!response.ok) throw new Error(payload.message || payload.error || "ระบบยังวิเคราะห์เสียงไม่ได้ ลองอีกครั้งนะ");
    const session: ReadingSession = { ...payload.session, studentId: getCurrentStudentId(), source: "real" };
    await browserSessionRepository.saveSession(session);
    router.push(`/student/result/${session.id}`);
  };

  const stop = useCallback(() => { const recorder = recorderRef.current; if (recorder && recorder.state !== "inactive") recorder.stop(); }, []);

  const start = async () => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") { setPhase("error"); setError("เบราว์เซอร์นี้ยังไม่รองรับการบันทึกเสียง ลองใช้ Chrome, Edge หรือ Safari รุ่นใหม่"); return; }
    try {
      const health = await fetch("/api/system/status", { cache: "no-store" }).then((response)=>response.json()).catch(()=>({ asr:{ready:false} }));
      if (!health.asr?.ready) { setPhase("offline"); setError("ระบบฟังเสียงยังไม่ออนไลน์ เปิด Typhoon ASR ก่อนเริ่มการอ่าน"); return; }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false });
      streamRef.current = stream; chunksRef.current = [];
      const candidates = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"];
      const mimeType = candidates.find((type)=>MediaRecorder.isTypeSupported(type));
      const recorder = new MediaRecorder(stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 40_000 }); recorderRef.current = recorder;
      recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
      recorder.onerror = () => { cleanup(); setPhase("error"); setError("เกิดข้อผิดพลาดระหว่างบันทึกเสียง ลองใหม่อีกครั้งนะ"); };
      recorder.onstop = async () => { const duration = Date.now() - startedRef.current; const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" }); cleanup(); try { await analyze(blob, duration); } catch (caught) { setPhase("error"); setError(caught instanceof Error ? caught.message : "วิเคราะห์เสียงไม่สำเร็จ"); } };
      const audioContext = new AudioContext(); const analyser = audioContext.createAnalyser(); analyser.fftSize = 64; audioContext.createMediaStreamSource(stream).connect(analyser); const data = new Uint8Array(analyser.frequencyBinCount);
      const draw = () => { analyser.getByteFrequencyData(data); setLevels(Array.from(data.slice(0,18)).map((value)=>Math.max(6,Math.min(40,value/4)))); animationRef.current=requestAnimationFrame(draw); }; draw();
      startedRef.current = Date.now(); setElapsed(0); setPhase("recording"); recorder.start(250);
      timerRef.current = setInterval(()=>{ const seconds=Math.floor((Date.now()-startedRef.current)/1000);setElapsed(seconds);if(seconds>=60) stop(); },250);
    } catch (caught) {
      cleanup(); setPhase("error");
      const name = caught instanceof DOMException ? caught.name : "";
      setError(name === "NotAllowedError" ? "ยังใช้ไมโครโฟนไม่ได้ อนุญาตการใช้ไมโครโฟน แล้วลองอีกครั้งนะ" : name === "NotFoundError" ? "ไม่พบไมโครโฟนบนอุปกรณ์นี้ ลองเชื่อมต่อไมโครโฟนแล้วเริ่มใหม่" : "เปิดไมโครโฟนไม่สำเร็จ ลองตรวจสอบการตั้งค่าอุปกรณ์นะ");
    }
  };
  const time = `${String(Math.floor(elapsed/60)).padStart(2,"0")}:${String(elapsed%60).padStart(2,"0")}`;
  if (phase === "processing") return <div className="paper-card processing-card" aria-live="polite"><div className="processing-icon"><LoaderCircle className="animate-spin" size={30}/></div><strong>{processLabels[processIndex]}</strong><p className="muted m-1">เก็บเสียงชั่วคราวและลบหลังประมวลผล</p></div>;
  return <div className="recorder"><button type="button" className={`mic-button ${phase === "recording" ? "recording" : ""}`} onClick={phase === "recording" ? stop : start} aria-label={phase === "recording" ? "หยุดบันทึกเสียง" : "เริ่มอ่าน"}>{phase === "recording" ? <Square size={26} fill="currentColor"/> : <Mic size={30}/>}</button><div className="record-status" aria-live="polite">{phase === "recording" ? <><strong>● กำลังฟังอยู่</strong><p className="timer">{time}</p><p>อ่านต่อได้เลย · สูงสุด 60 วินาที</p><div className="wave" aria-hidden="true">{levels.map((height,index)=><span key={index} style={{height}}/>)}</div></> : <><strong>🎙 เริ่มอ่าน</strong><p>แตะปุ่มแล้วอ่านออกเสียงตามบทด้านบน</p></>}</div>{(phase === "error" || phase === "offline") && <div className="error-box" role="alert"><AlertCircle size={21}/><div><strong>{phase === "offline" ? "ระบบฟังเสียงยังไม่ออนไลน์" : "ยังเริ่มการอ่านไม่ได้"}</strong><p className="m-0 mt-1">{error}</p></div></div>}</div>;
}

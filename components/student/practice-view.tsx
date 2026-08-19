"use client";

import Link from "next/link";
import { Mic, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { browserSessionRepository } from "@/lib/storage";
import type { ReadingSession } from "@/lib/data";

export function PracticeView({id,word}:{id:string;word:string}){const[session,setSession]=useState<ReadingSession|null>(null);useEffect(()=>{browserSessionRepository.getSession(id).then(setSession)},[id]);const speak=()=>{if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(word);utterance.lang="th-TH";utterance.rate=.72;window.speechSynthesis.speak(utterance)};return <main className="practice-wrap"><span className="eyebrow">ฝึกซ้ำทีละคำ</span><h1 className="display text-4xl mt-2">ฟัง แล้วลองอ่านตาม</h1><section className="paper-card practice-card"><span className="pill">คำที่ควรลองอีกครั้ง</span><div className="practice-word">{word||"ผีเสื้อ"}</div><p className="syllables">ค่อย ๆ ออกเสียงให้ชัดตามจังหวะของหนู</p><div className="practice-controls"><button className="btn-secondary" onClick={speak}><Volume2 size={19}/> ฟังคำตัวอย่าง</button>{session&&<Link className="btn-primary" href={`/student/read/${session.passageId}`}><Mic size={19}/> ลองอ่านอีกครั้ง</Link>}</div><p className="muted mt-5 text-sm">เสียงอ่านจากอุปกรณ์ · การลองใหม่จะส่งเสียงจริงผ่าน Typhoon อีกครั้ง</p></section></main>}

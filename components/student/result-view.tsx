"use client";

import Link from "next/link";
import { ArrowRight, LayoutDashboard, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { browserSessionRepository } from "@/lib/storage";
import { getPassage, type ReadingSession } from "@/lib/data";

const classes = { MATCH:"word-match",SUBSTITUTION:"word-substitution",OMISSION:"word-omission",INSERTION:"word-insertion" } as const;
export function ResultView({ id }: { id: string }) {
  const [session,setSession]=useState<ReadingSession|null|undefined>(undefined);
  useEffect(()=>{browserSessionRepository.getSession(id).then(setSession)},[id]);
  if(session===undefined)return <main className="result-wrap">กำลังเตรียมผลการอ่าน...</main>;
  if(!session)return <main className="result-wrap"><div className="paper-card result-hero"><h1>ยังไม่พบผลการอ่าน</h1><Link className="btn-primary mt-4" href="/student/home">กลับหน้าหลัก</Link></div></main>;
  const passage=getPassage(session.passageId)!;
  return <main className="result-wrap"><section className="paper-card result-hero"><span className="pill"><Sparkles size={14} className="inline mr-1"/> วิเคราะห์ด้วย Typhoon</span><h1 className="display">เก่งมาก! อ่านจบแล้ว</h1><p>นี่คือคำที่ AI ช่วยฟังให้ ครูยังตรวจแก้ผลได้เสมอ</p></section><section className="metric-row" aria-label="สรุปผลการอ่าน"><div className="paper-card metric-card"><b>{session.metrics.accuracy}%</b><span>ความแม่นยำ</span></div><div className="paper-card metric-card"><b>{session.metrics.completion}%</b><span>อ่านครบ</span></div><div className="paper-card metric-card"><b>{session.metrics.estimatedWpm}</b><span>คำ/นาที · ความเร็วโดยประมาณ</span></div></section><section className="paper-card alignment-card"><h2>AI ช่วยฟังได้แบบนี้</h2><p className="muted m-0">เขียว = ตรงกัน · ส้ม/แดง = คำที่ควรลองอีกครั้ง</p><div className="aligned-text">{session.alignment.map((item,index)=><span key={`${index}-${item.referenceWord}`} className={`word ${classes[item.operation]}`} title={item.operation !== "MATCH" ? `AI ได้ยิน: ${item.recognizedWord || "ข้าม"}` : undefined}>{item.referenceWord || `+${item.recognizedWord}`}</span>)}</div><p className="muted"><strong>AI transcript:</strong> {session.transcript}</p></section><section className="paper-card alignment-card"><h2>คำที่ควรลองอีกครั้ง</h2>{session.difficultWords.length?<div className="practice-list">{session.difficultWords.slice(0,4).map((word)=><div className="practice-item" key={word}><span>{word}</span><Link className="btn-secondary !min-h-10 !px-4" href={`/student/practice/${session.id}?word=${encodeURIComponent(word)}`}>ฝึกคำนี้ <ArrowRight size={16}/></Link></div>)}</div>:<p className="muted">รอบนี้ยังไม่พบคำที่ต้องฝึกเพิ่ม เยี่ยมมาก!</p>}</section><div className="result-actions"><Link href={`/student/read/${passage.id}`} className="btn-secondary"><RotateCcw size={18}/> อ่านอีกครั้ง</Link><Link href="/teacher/dashboard" className="btn-primary"><LayoutDashboard size={18}/> ดูมุมมองครู</Link></div></main>;
}

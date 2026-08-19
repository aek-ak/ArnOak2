"use client";

import Link from "next/link";
import { ArrowRight, LogOut } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Brand } from "@/components/brand";
import { getCurrentStudentId } from "@/lib/storage";
import { getStudent, type Student } from "@/lib/data";

export default function StudentHomePage() {
  const studentId = useSyncExternalStore(() => () => undefined, getCurrentStudentId, () => "mali");
  const student: Student = getStudent(studentId) || getStudent("mali")!;
  return <main className="container page-shell"><header className="student-topbar"><Brand/><Link href="/student" className="btn-quiet"><LogOut size={17}/> ออกจากห้อง</Link></header><section className="student-home"><div className="welcome"><div><span className="eyebrow">บทฝึกวันนี้</span><h1 className="display">สวัสดี {student.name} 👋</h1><p>พร้อมฝึกอ่านวันนี้ไหม?</p></div><span className="pill">ชั้น ป.2/1</span></div><article className="paper-card today-card"><div><span className="eyebrow">บทที่ 3 · ระดับ ป.2</span><h2>กระต่ายกับผีเสื้อ</h2><div className="today-meta"><span className="pill">ประมาณ 1 นาที</span><span className="pill">เรื่องราวธรรมชาติ</span></div><Link href="/student/read/rabbit-butterfly" className="btn-primary">เริ่มอ่าน <ArrowRight size={18}/></Link></div><div className="book-art" aria-hidden="true"><span className="book-icon">🐇</span></div></article><div className="stats-grid"><div className="paper-card stat"><span className="stat-icon">⭐</span><div><strong>{student.stars} ดาว</strong><small>สะสมจากการฝึก</small></div></div><div className="paper-card stat"><span className="stat-icon">🔥</span><div><strong>{student.streak} วัน</strong><small>ฝึกต่อเนื่อง</small></div></div><div className="paper-card stat"><span className="stat-icon">📚</span><div><strong>{student.completed} บท</strong><small>อ่านแล้วทั้งหมด</small></div></div></div></section></main>;
}

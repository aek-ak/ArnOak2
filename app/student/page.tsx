"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";
import { CLASS_CODE, students } from "@/lib/data";
import { setCurrentStudentId } from "@/lib/storage";

export default function StudentEntryPage() {
  const router = useRouter();
  const [classCode, setClassCode] = useState(CLASS_CODE);
  const [studentId, setStudentId] = useState("mali");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const enter = (demo = false) => {
    const student = students.find((item) => item.id === studentId);
    if (!demo && (classCode.toUpperCase() !== CLASS_CODE || !student || student.pin !== pin)) { setError("ตรวจสอบรหัสห้องเรียน ชื่อนักเรียน และ PIN อีกครั้งนะ"); return; }
    setCurrentStudentId(demo ? "mali" : studentId); router.push("/student/home");
  };
  return <main className="container page-shell"><header className="student-topbar"><Brand /><a className="btn-quiet" href="/teacher/dashboard">มุมมองครู</a></header><section className="entry-wrap"><div className="entry-copy"><span className="eyebrow">พื้นที่ฝึกอ่านของนักเรียน</span><h1 className="display">มาอ่าน<br />ด้วยกันนะ</h1><p>เลือกชื่อของหนู แล้วเริ่มบทฝึกสั้น ๆ วันนี้ เสียงจะถูกใช้เพื่อวิเคราะห์ชั่วคราวและไม่ถูกเก็บไว้</p></div><div className="paper-card entry-card"><span className="pill">ชั้น ป.2/1 · DEMO</span><h2 className="mt-4">เข้าสู่ห้องเรียน</h2><p className="muted m-0">สำหรับต้นแบบนี้ใช้การยืนยันตัวตนแบบทดลอง</p><div className="form-grid"><label>รหัสห้องเรียน<input value={classCode} onChange={(event)=>setClassCode(event.target.value)} autoCapitalize="characters" /></label><label>นักเรียน<select value={studentId} onChange={(event)=>setStudentId(event.target.value)}>{students.map((student)=><option value={student.id} key={student.id}>{student.name}</option>)}</select></label><label>PIN<input value={pin} onChange={(event)=>setPin(event.target.value)} inputMode="numeric" type="password" maxLength={4} placeholder="••••" /></label>{error&&<p className="error-box !m-0" role="alert">{error}</p>}<button className="btn-primary" type="button" onClick={()=>enter(false)}>เข้าห้องเรียน <ArrowRight size={18}/></button><button className="btn-secondary" type="button" onClick={()=>enter(true)}>เข้าโหมดทดลอง</button><div className="demo-note"><ShieldCheck size={17} className="inline mr-2"/><strong>เดโม:</strong> ระบบนี้ไม่ใช่บัญชีผู้ใช้จริง และไม่ใช่ระบบคะแนน RT อย่างเป็นทางการ</div></div></div></section></main>;
}

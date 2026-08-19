import Link from "next/link";
import { ArrowLeft, LayoutDashboard } from "lucide-react";
import { Brand } from "@/components/brand";

export function StudentTopbar({ backHref = "/student/home", backLabel = "กลับ", teacher = false }: { backHref?: string; backLabel?: string; teacher?: boolean }) {
  return (
    <header className="student-topbar container">
      <Link href={backHref} className="btn-quiet"><ArrowLeft size={19} /> <span>{backLabel}</span></Link>
      <Brand compact />
      {teacher ? <Link href="/teacher/dashboard" className="btn-secondary !min-h-10 !px-4"><LayoutDashboard size={17} /> <span className="hidden sm:inline">มุมมองครู</span></Link> : <span className="w-12" />}
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookHeart, LibraryBig, Settings2, UsersRound } from "lucide-react";
import { Brand } from "@/components/brand";

const teacherLinks = [
  ["/teacher/dashboard", "ภาพรวม", BarChart3],
  ["/teacher/dashboard#students", "นักเรียน", UsersRound],
  ["/teacher/passages", "บทอ่าน", LibraryBig],
  ["/teacher/system", "ระบบ", Settings2],
] as const;

export function TeacherSidebar() {
  const path = usePathname();
  return (
    <aside className="teacher-sidebar">
      <Brand />
      <nav aria-label="เมนูครู">
        {teacherLinks.map(([href, label, Icon]) => (
          <Link key={href} href={href} className={path.startsWith(href.split("#")[0]) ? "active" : ""}>
            <Icon size={19} aria-hidden="true" />{label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-[22px] bg-[#e9f1d5] p-4 text-sm text-[var(--forest-dark)]">
        <div className="mb-2 inline-flex items-center gap-2 font-extrabold"><BookHeart size={17} /> โหมดทดลอง</div>
        <p className="m-0 leading-relaxed">ข้อมูลตัวอย่างและผลอ่านจริงบนอุปกรณ์นี้</p>
      </div>
    </aside>
  );
}

export function TeacherLayout({ children }: { children: React.ReactNode }) {
  return <div className="teacher-layout"><TeacherSidebar /><main className="teacher-main">{children}</main></div>;
}

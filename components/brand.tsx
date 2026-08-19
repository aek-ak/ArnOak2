import Link from "next/link";
import { BookOpenText } from "lucide-react";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 no-underline text-[var(--ink)]" aria-label="อ่านออก หน้าหลัก">
      <span className="grid size-11 place-items-center rounded-[16px] bg-[var(--forest-dark)] text-white shadow-lg shadow-green-950/10">
        <BookOpenText size={23} strokeWidth={2.2} aria-hidden="true" />
      </span>
      {!compact && <span><strong className="block text-[1.04rem] leading-tight">อ่านออก</strong><small className="block text-xs font-bold tracking-[.16em] text-[var(--forest)]">ARNORK AI</small></span>}
    </Link>
  );
}

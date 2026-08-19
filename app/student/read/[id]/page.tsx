import { notFound } from "next/navigation";
import { Recorder } from "@/components/student/recorder";
import { StudentTopbar } from "@/components/topbar";
import { getPassage } from "@/lib/data";

export default async function ReadingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const passage = getPassage(id); if (!passage) notFound();
  return <><StudentTopbar backHref="/student/home" backLabel="บทฝึก" teacher/><main className="reading-layout"><header className="reading-head"><span className="pill">บทที่ 3 · {passage.grade}</span><h1 className="display">{passage.title}</h1><p>ค่อย ๆ อ่านตามจังหวะของหนูได้เลย</p></header><article className="paper-card passage-card"><p className="passage-text">{passage.text}</p></article><Recorder passageId={passage.id}/></main></>;
}

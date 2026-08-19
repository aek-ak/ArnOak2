import Link from "next/link";
import { ArrowRight, BarChart3, Mic2, Sparkles } from "lucide-react";
import { Brand } from "@/components/brand";
import { AccessForm } from "@/components/access-form";
import { hasDemoAccess } from "@/lib/access";
import styles from "./landing.module.css";

export default async function LandingPage() {
  const access = await hasDemoAccess();
  return (
    <main className={`page-shell ${styles.landing} leaf-grid`}>
      <nav className={`container ${styles.nav}`}>
        <Brand />
        {access && <div className={styles.navActions}><Link className="btn-quiet" href="/teacher/dashboard">สำหรับครู</Link><Link className="btn-primary !min-h-10" href="/student">เริ่มทดลอง <ArrowRight size={17} /></Link></div>}
      </nav>
      {!access ? (
        <section className={`container ${styles.access}`}>
          <div className={`paper-card ${styles.accessCard}`}><span className="pill">PRIVATE DEMO</span><h1 className="display">อ่านออก</h1><p className="muted">พื้นที่ทดลองสำหรับครูและผู้สนใจ</p><AccessForm /></div>
        </section>
      ) : <>
        <section className={`container ${styles.hero}`}>
          <div>
            <span className="eyebrow">ฟัง · ชี้จุด · ฝึกซ้ำ · รายงาน</span>
            <h1 className="display">อ่านออก</h1>
            <p className={styles.headline}>AI ที่ช่วยฟังเด็กอ่านทีละคน</p>
            <p className={styles.support}>ฝึกอ่านภาษาไทย เห็นคำที่ควรลองอีกครั้ง<br />และช่วยครูติดตามเด็กทั้งห้องได้ง่ายขึ้น</p>
            <div className={styles.actions}><Link className="btn-primary" href="/student">ลองเป็นนักเรียน <ArrowRight size={18} /></Link><Link className="btn-secondary" href="/teacher/dashboard"><BarChart3 size={18} /> ดูแดชบอร์ดครู</Link></div>
          </div>
          <div className={styles.previewWrap} aria-label="ตัวอย่างหน้าจอผลการอ่าน">
            <div className={styles.halo} />
            <div className={`paper-card ${styles.preview}`}>
              <div className={styles.previewTop}><div><small className="muted">บทที่ 3 · ป.2</small><strong className="block text-lg">กระต่ายกับผีเสื้อ</strong></div><span className="pill">กำลังฝึก</span></div>
              <p className={styles.reading}><span className={styles.wordGood}>มัน</span> <span className={styles.wordGood}>เห็น</span> <span className={styles.wordTry}>ผีเสื้อ</span> บินผ่านมา</p>
              <div className={styles.listen}><span className={styles.mic}><Mic2 size={22} /></span><div><small className="opacity-75">คำที่ควรลองอีกครั้ง</small><strong className="block">ผีเสื้อ</strong></div><Sparkles className="ml-auto text-[var(--lime)]" /></div>
            </div>
            <div className={styles.floatCard}><small className="muted">ความแม่นยำ</small><b className="block">82%</b><small>ดีขึ้นจากครั้งก่อน</small></div>
          </div>
        </section>
        <section className={styles.workflow}><div className="container"><span className="eyebrow">หนึ่งรอบการฝึกที่ชัดเจน</span><h2 className="display">เด็กอ่าน ครูเห็นจุดที่ช่วยได้</h2><div className={styles.steps}>{[["01","ฟัง","รับเสียงอ่านจริงจากไมโครโฟน"],["02","ชี้จุด","เทียบคำอย่างโปร่งใส"],["03","ฝึกซ้ำ","กลับมาลองคำที่ยังติดขัด"],["04","รายงาน","เห็นภาพทั้งห้องในหน้าจอเดียว"]].map(([number,title,copy])=><article className={styles.step} key={number}><span className={styles.stepNum}>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
      </>}
    </main>
  );
}

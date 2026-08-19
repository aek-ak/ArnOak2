import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-thai";
import "@fontsource-variable/noto-serif-thai";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "อ่านออก — ArnOrk AI", template: "%s | อ่านออก" },
  description: "AI ที่ช่วยฟังเด็กอ่านทีละคน ชี้คำที่ควรลองอีกครั้ง และช่วยครูติดตามการฝึกอ่านทั้งห้อง",
  openGraph: {
    title: "อ่านออก — ArnOrk AI",
    description: "ฟัง · ชี้จุด · ฝึกซ้ำ · รายงาน",
    locale: "th_TH",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

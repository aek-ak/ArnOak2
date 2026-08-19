export type Grade = "ป.1" | "ป.2" | "ป.3";
export type Operation = "MATCH" | "SUBSTITUTION" | "OMISSION" | "INSERTION";
export type RiskStatus = "NEEDS_ATTENTION" | "PRACTICE_MORE" | "ON_TRACK";

export interface Passage {
  id: string;
  title: string;
  grade: Grade;
  minutes: number;
  text: string;
  tokens: string[];
  theme: string;
}

export interface AlignedToken {
  referenceWord: string | null;
  recognizedWord: string | null;
  operation: Operation;
  referenceIndex: number | null;
  similarity?: number;
  aiStatus?: Operation;
  teacherStatus?: "CORRECT" | "MISMATCH" | "SKIPPED" | null;
}

export interface ReadingMetrics {
  accuracy: number;
  completion: number;
  estimatedWpm: number;
  matchCount: number;
  omissionCount: number;
  substitutionCount: number;
  insertionCount: number;
  referenceTokenCount: number;
}

export interface ReadingSession {
  id: string;
  studentId: string;
  passageId: string;
  transcript: string;
  alignment: AlignedToken[];
  metrics: ReadingMetrics;
  difficultWords: string[];
  durationMs: number;
  createdAt: string;
  source: "seed" | "real";
  model?: string;
  device?: string;
}

export interface Student {
  id: string;
  name: string;
  pin: string;
  avatar: string;
  grade: Grade;
  stars: number;
  streak: number;
  completed: number;
}

export const CLASS_CODE = "ARNORK26";
export const CLASS_NAME = "ป.2/1";

export const students: Student[] = [
  { id: "mali", name: "มะลิ", pin: "1111", avatar: "ม", grade: "ป.2", stars: 12, streak: 3, completed: 7 },
  { id: "phupha", name: "ภูผา", pin: "2222", avatar: "ภ", grade: "ป.2", stars: 16, streak: 5, completed: 9 },
  { id: "tonkla", name: "ต้นกล้า", pin: "3333", avatar: "ต", grade: "ป.2", stars: 8, streak: 2, completed: 6 },
  { id: "baifern", name: "ใบเฟิร์น", pin: "4444", avatar: "บ", grade: "ป.2", stars: 19, streak: 6, completed: 11 },
  { id: "natee", name: "นที", pin: "5555", avatar: "น", grade: "ป.2", stars: 10, streak: 3, completed: 8 },
];

export const passages: Passage[] = [
  { id: "cat-home", title: "แมวหน้าบ้าน", grade: "ป.1", minutes: 1, theme: "สัตว์ใกล้ตัว", text: "แมวสีขาวนั่งอยู่หน้าบ้าน มันมองนกตัวเล็กบนรั้ว แล้วเดินกลับมาหาฉัน", tokens: ["แมว", "สีขาว", "นั่ง", "อยู่", "หน้าบ้าน", "มัน", "มอง", "นก", "ตัวเล็ก", "บน", "รั้ว", "แล้ว", "เดิน", "กลับมา", "หา", "ฉัน"] },
  { id: "morning-rain", title: "ฝนตกตอนเช้า", grade: "ป.1", minutes: 1, theme: "ธรรมชาติ", text: "ตอนเช้าฝนตกเบาเบา แม่กางร่มให้ฉัน เราเดินไปโรงเรียนด้วยกัน", tokens: ["ตอนเช้า", "ฝนตก", "เบา", "เบา", "แม่", "กางร่ม", "ให้", "ฉัน", "เรา", "เดิน", "ไป", "โรงเรียน", "ด้วยกัน"] },
  { id: "bird-tree", title: "นกบนต้นไม้", grade: "ป.1", minutes: 1, theme: "ธรรมชาติ", text: "นกน้อยเกาะบนกิ่งไม้ มันร้องเพลงเสียงใส เด็กเด็กยืนฟังอย่างมีความสุข", tokens: ["นกน้อย", "เกาะ", "บน", "กิ่งไม้", "มัน", "ร้องเพลง", "เสียง", "ใส", "เด็ก", "เด็ก", "ยืน", "ฟัง", "อย่าง", "มีความสุข"] },
  { id: "rabbit-butterfly", title: "กระต่ายกับผีเสื้อ", grade: "ป.2", minutes: 1, theme: "การสังเกต", text: "กระต่ายน้อยวิ่งเล่นอยู่กลางทุ่งหญ้า\nมันเห็นผีเสื้อบินผ่านมา\nจึงหยุดมองก่อนจะวิ่งตามไปอย่างสนุกสนาน", tokens: ["กระต่ายน้อย", "วิ่ง", "เล่น", "อยู่", "กลาง", "ทุ่งหญ้า", "มัน", "เห็น", "ผีเสื้อ", "บิน", "ผ่านมา", "จึง", "หยุด", "มอง", "ก่อน", "จะ", "วิ่ง", "ตาม", "ไป", "อย่าง", "สนุกสนาน"] },
  { id: "grandma-garden", title: "สวนผักของยาย", grade: "ป.2", minutes: 1, theme: "อาหาร", text: "ยายปลูกผักหลายชนิดไว้หลังบ้าน ฉันช่วยรดน้ำทุกเย็น ผักจึงเติบโตและสดสวย", tokens: ["ยาย", "ปลูก", "ผัก", "หลาย", "ชนิด", "ไว้", "หลังบ้าน", "ฉัน", "ช่วย", "รดน้ำ", "ทุก", "เย็น", "ผัก", "จึง", "เติบโต", "และ", "สด", "สวย"] },
  { id: "market-mom", title: "ไปตลาดกับแม่", grade: "ป.2", minutes: 1, theme: "ชุมชน", text: "แม่พาฉันไปตลาดในตอนเช้า เราเลือกผลไม้สีสวย แล้วแวะซื้อขนมให้คุณยาย", tokens: ["แม่", "พา", "ฉัน", "ไป", "ตลาด", "ใน", "ตอนเช้า", "เรา", "เลือก", "ผลไม้", "สี", "สวย", "แล้ว", "แวะ", "ซื้อ", "ขนม", "ให้", "คุณยาย"] },
  { id: "canal-boat", title: "เรือริมคลอง", grade: "ป.3", minutes: 2, theme: "ชุมชน", text: "เรือลำเล็กแล่นช้าไปตามคลอง คนขับโบกมือทักทายเด็กที่ยืนอยู่บนสะพาน ก่อนนำผักสดไปส่งที่ตลาด", tokens: ["เรือ", "ลำ", "เล็ก", "แล่น", "ช้า", "ไป", "ตาม", "คลอง", "คนขับ", "โบกมือ", "ทักทาย", "เด็ก", "ที่", "ยืน", "อยู่", "บน", "สะพาน", "ก่อน", "นำ", "ผักสด", "ไป", "ส่ง", "ที่", "ตลาด"] },
  { id: "natee-friend", title: "เพื่อนใหม่ของนที", grade: "ป.3", minutes: 2, theme: "มิตรภาพ", text: "วันนี้มีนักเรียนใหม่เข้ามาในห้อง นทีชวนเขานั่งด้วยกันและพาไปดูห้องสมุด ทั้งคู่จึงเริ่มสนิทกัน", tokens: ["วันนี้", "มี", "นักเรียน", "ใหม่", "เข้ามา", "ใน", "ห้อง", "นที", "ชวน", "เขา", "นั่ง", "ด้วยกัน", "และ", "พา", "ไป", "ดู", "ห้องสมุด", "ทั้งคู่", "จึง", "เริ่ม", "สนิท", "กัน"] },
  { id: "mango-sticky-rice", title: "ข้าวเหนียวมะม่วง", grade: "ป.3", minutes: 2, theme: "วัฒนธรรมอาหาร", text: "พ่อช่วยหั่นมะม่วงสุกเป็นชิ้นพอดีคำ แม่ราดน้ำกะทิหอมบนข้าวเหนียวมูน แล้วทุกคนแบ่งกันชิมอย่างเอร็ดอร่อย", tokens: ["พ่อ", "ช่วย", "หั่น", "มะม่วง", "สุก", "เป็น", "ชิ้น", "พอดีคำ", "แม่", "ราด", "น้ำกะทิ", "หอม", "บน", "ข้าวเหนียวมูน", "แล้ว", "ทุกคน", "แบ่ง", "กัน", "ชิม", "อย่าง", "เอร็ดอร่อย"] },
];

export const getPassage = (id: string) => passages.find((passage) => passage.id === id);
export const getStudent = (id: string) => students.find((student) => student.id === id);

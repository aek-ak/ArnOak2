import { alignTokens, calculateMetrics } from "@/lib/reading";
import { getPassage, type ReadingSession } from "@/lib/data";

const histories: Array<[string, string, number, string[]]> = [
  ["mali", "ผีเซื้อ", 58, ["ผีเสื้อ", "สนุกสนาน"]],
  ["phupha", "ผ่าน มา", 76, ["ผ่านมา"]],
  ["tonkla", "ทุ่ง ย่า", 67, ["ทุ่งหญ้า", "ก่อน"]],
  ["baifern", "", 91, ["เอร็ดอร่อย"]],
  ["natee", "เพือน", 82, ["เพื่อน", "ห้องสมุด"]],
];

export function createSeedSessions(): ReadingSession[] {
  const passage = getPassage("rabbit-butterfly")!;
  const now = Date.now();
  return histories.flatMap(([studentId, heard, base, words], studentIndex) => [0, 1, 2].map((offset) => {
    const accuracy = Math.min(96, base + offset * 5);
    const recognized = [...passage.tokens];
    if (studentIndex < 3) recognized[8] = heard || recognized[8];
    if (studentIndex === 0 && offset === 0) recognized.splice(2, 1);
    const alignment = alignTokens(passage.tokens, recognized);
    const calculated = calculateMetrics(alignment, 44000 - offset * 2500);
    return {
      id: `seed-${studentId}-${offset}`,
      studentId,
      passageId: passage.id,
      transcript: recognized.join(" "),
      alignment,
      metrics: { ...calculated, accuracy, completion: Math.min(98, accuracy + 14), estimatedWpm: 31 + studentIndex * 3 + offset * 2 },
      difficultWords: offset === 2 ? words.slice(0, 1) : words,
      durationMs: 44000 - offset * 2500,
      createdAt: new Date(now - (studentIndex + offset * 4) * 86400000).toISOString(),
      source: "seed" as const,
      model: "demo-history",
      device: "seed",
    };
  }));
}

export const seedSessions = createSeedSessions();

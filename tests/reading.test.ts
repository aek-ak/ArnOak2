import { describe, expect, it } from "vitest";
import { alignTokens, calculateMetrics, classifyRisk, difficultWords } from "@/lib/reading";

describe("reading alignment and metrics", () => {
  it("preserves substitutions as evidence", () => {
    const alignment = alignTokens(["มัน", "เห็น", "ผีเสื้อ", "บิน", "ผ่านมา"], ["มัน", "เห็น", "ผีเซื้อ", "บิน", "ผ่านมา"]);
    expect(alignment[2]).toMatchObject({ referenceWord: "ผีเสื้อ", recognizedWord: "ผีเซื้อ", operation: "SUBSTITUTION" });
    expect(difficultWords(alignment)).toEqual(["ผีเสื้อ"]);
  });
  it("calculates reference-based metrics", () => {
    const alignment = alignTokens(["กระต่าย", "วิ่ง", "เล่น", "อยู่"], ["กระต่าย", "วิ่ง", "อยู่"]);
    expect(calculateMetrics(alignment, 30_000)).toMatchObject({ accuracy: 75, completion: 75, estimatedWpm: 6, omissionCount: 1 });
  });
});

describe("transparent risk rules", () => {
  it.each([[59, 100, "NEEDS_ATTENTION"], [90, 69, "NEEDS_ATTENTION"], [72, 90, "PRACTICE_MORE"], [80, 80, "ON_TRACK"]] as const)("classifies %s/%s", (accuracy, completion, expected) => expect(classifyRisk(accuracy, completion)).toBe(expected));
});

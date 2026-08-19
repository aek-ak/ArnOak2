import "fake-indexeddb/auto";
import { beforeEach, describe, expect, it } from "vitest";
import { browserSessionRepository } from "@/lib/storage";
import type { ReadingSession } from "@/lib/data";

describe("browser session repository", () => {
  beforeEach(async () => { await new Promise<void>((resolve) => { const request = indexedDB.deleteDatabase("arnork-demo"); request.onsuccess = () => resolve(); request.onerror = () => resolve(); }); });
  it("persists a real session and returns seed history too", async () => {
    const session: ReadingSession = { id: "real-test", studentId: "mali", passageId: "rabbit-butterfly", transcript: "มันเห็นผีเสื้อ", alignment: [], metrics: { accuracy: 88, completion: 100, estimatedWpm: 31, matchCount: 3, omissionCount: 0, substitutionCount: 0, insertionCount: 0, referenceTokenCount: 3 }, difficultWords: [], durationMs: 5000, createdAt: new Date().toISOString(), source: "real" };
    await browserSessionRepository.saveSession(session);
    expect(await browserSessionRepository.getSession("real-test")).toMatchObject({ source: "real", transcript: "มันเห็นผีเสื้อ" });
    expect((await browserSessionRepository.listSessions()).some((item) => item.source === "seed")).toBe(true);
  });
});

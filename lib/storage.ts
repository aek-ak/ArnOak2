"use client";

import { openDB, type IDBPDatabase } from "idb";
import type { ReadingSession } from "@/lib/data";
import { seedSessions } from "@/lib/seed";

const DB_NAME = "arnork-demo";
const STORE = "sessions";

export interface SessionRepository {
  listSessions(): Promise<ReadingSession[]>;
  getSession(id: string): Promise<ReadingSession | null>;
  saveSession(session: ReadingSession): Promise<void>;
}

let database: Promise<IDBPDatabase> | null = null;

function db() {
  if (!database) {
    database = openDB(DB_NAME, 1, {
      upgrade(instance) { if (!instance.objectStoreNames.contains(STORE)) instance.createObjectStore(STORE, { keyPath: "id" }); },
    });
  }
  return database;
}

export const browserSessionRepository: SessionRepository = {
  async listSessions() {
    if (typeof window === "undefined" || !("indexedDB" in window)) return seedSessions;
    const stored = await (await db()).getAll(STORE) as ReadingSession[];
    return [...stored, ...seedSessions.filter((seed) => !stored.some((item) => item.id === seed.id))]
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  },
  async getSession(id) {
    if (id.startsWith("seed-")) return seedSessions.find((item) => item.id === id) ?? null;
    if (typeof window === "undefined" || !("indexedDB" in window)) return null;
    return ((await (await db()).get(STORE, id)) as ReadingSession | undefined) ?? null;
  },
  async saveSession(session) {
    if (typeof window === "undefined" || !("indexedDB" in window)) return;
    await (await db()).put(STORE, session);
  },
};

export function getCurrentStudentId() {
  if (typeof window === "undefined") return "mali";
  return window.localStorage.getItem("arnork-student") || "mali";
}

export function setCurrentStudentId(id: string) {
  window.localStorage.setItem("arnork-student", id);
}

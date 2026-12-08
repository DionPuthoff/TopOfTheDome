import type { Sensitivity } from "@/lib/sensors/tiltDetector";

export type DifficultySetting = "easy" | "medium" | "hard" | "mixed";
export type RoundSeconds = 30 | 60 | 90 | 120;

export interface GameSettings {
  roundSeconds: RoundSeconds;
  teams: number; // 1 = no teams, just play
  difficulty: DifficultySetting;
  sound: boolean;
  haptics: boolean;
  sensitivity: Sensitivity;
  /** Always show on-screen Correct/Skip buttons, even when tilt works. */
  tapButtons: boolean;
  selectedCategories: string[];
}

export const DEFAULT_SETTINGS: GameSettings = {
  roundSeconds: 60,
  teams: 1,
  difficulty: "mixed",
  sound: true,
  haptics: true,
  sensitivity: "normal",
  tapButtons: false,
  selectedCategories: [],
};

const KEY = "totd:settings:v1";

function safeStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null; // private mode / blocked storage
  }
}

export function loadSettings(): GameSettings {
  const ls = safeStorage();
  if (!ls) return DEFAULT_SETTINGS;
  try {
    const raw = ls.getItem(KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    const merged = { ...DEFAULT_SETTINGS, ...parsed };
    if (![30, 60, 90, 120].includes(merged.roundSeconds)) merged.roundSeconds = 60;
    if (!["easy", "medium", "hard", "mixed"].includes(merged.difficulty)) merged.difficulty = "mixed";
    if (!["gentle", "normal", "twitchy"].includes(merged.sensitivity)) merged.sensitivity = "normal";
    merged.teams = Math.max(1, Math.min(4, Math.round(Number(merged.teams) || 1)));
    if (!Array.isArray(merged.selectedCategories)) merged.selectedCategories = [];
    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(s: GameSettings) {
  const ls = safeStorage();
  if (!ls) return;
  try {
    ls.setItem(KEY, JSON.stringify(s));
  } catch {
    /* quota or privacy mode — preferences just won't persist */
  }
}

// ---- recently seen cards, so back-to-back rounds don't repeat ----

const SEEN_KEY = "totd:seen:v1";
const SEEN_MAX = 400;

export function loadSeen(): string[] {
  const ls = safeStorage();
  if (!ls) return [];
  try {
    const v = JSON.parse(ls.getItem(SEEN_KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function rememberSeen(words: string[]) {
  const ls = safeStorage();
  if (!ls || !words.length) return;
  try {
    const next = [...loadSeen().filter((w) => !words.includes(w)), ...words].slice(-SEEN_MAX);
    ls.setItem(SEEN_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

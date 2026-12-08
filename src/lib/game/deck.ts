import type { CategoryDef, Difficulty } from "@/data/types";
import type { DifficultySetting } from "./settings";

export interface Card {
  /** Stable key: category id + word. */
  id: string;
  word: string;
  categoryId: string;
  difficulty: Difficulty;
}

export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const LEVELS: Difficulty[] = ["easy", "medium", "hard"];

/**
 * Build a shuffled deck from the chosen categories and difficulty.
 * Recently seen cards are pushed to the back rather than removed,
 * so small selections never run dry.
 */
export function buildDeck(
  categories: CategoryDef[],
  difficulty: DifficultySetting,
  recentlySeen: string[] = [],
  rand: () => number = Math.random,
): Card[] {
  const levels = difficulty === "mixed" ? LEVELS : [difficulty];
  const all: Card[] = [];
  const seenIds = new Set<string>();
  for (const cat of categories) {
    for (const level of levels) {
      for (const word of cat.words[level]) {
        const id = `${cat.id}:${word}`;
        if (seenIds.has(id)) continue;
        seenIds.add(id);
        all.push({ id, word, categoryId: cat.id, difficulty: level });
      }
    }
  }
  const seen = new Set(recentlySeen);
  const fresh = shuffle(all.filter((c) => !seen.has(c.id)), rand);
  // Oldest-seen first among the repeats.
  const order = new Map(recentlySeen.map((id, i) => [id, i]));
  const stale = all.filter((c) => seen.has(c.id)).sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  return [...fresh, ...stale];
}

/** Total words available for a selection, for the "N cards" label. */
export function countWords(categories: CategoryDef[], difficulty: DifficultySetting): number {
  const levels = difficulty === "mixed" ? LEVELS : [difficulty];
  return categories.reduce((n, c) => n + levels.reduce((m, l) => m + c.words[l].length, 0), 0);
}

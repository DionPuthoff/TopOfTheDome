import type { Card } from "./deck";

export type Screen = "home" | "howto" | "settings" | "categories" | "setup" | "ready" | "play" | "results";

export interface CardResult {
  card: Card;
  outcome: "correct" | "skip";
}

export interface RoundResult {
  team: number; // 0-based
  results: CardResult[];
  /** The card on screen when time ran out (not scored). */
  lastCard: Card | null;
}

export function tally(r: RoundResult) {
  const correct = r.results.filter((x) => x.outcome === "correct").length;
  return { correct, skipped: r.results.length - correct };
}

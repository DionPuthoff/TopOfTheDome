import type { PatternKind } from "@/lib/design/tokens";

export type Difficulty = "easy" | "medium" | "hard";

/** Illustration drawn on the category's record sleeve. */
export type IlloKind =
  | "clapper"
  | "vinyl"
  | "sunglasses"
  | "paw"
  | "pizza"
  | "ball"
  | "lamp"
  | "joystick"
  | "globe"
  | "cursor"
  | "bust"
  | "dice";

export interface CategoryDef {
  id: string;
  name: string;
  /** One-liner on the sleeve. */
  blurb: string;
  sleeve: { bg: string; ink: string; text: string; pattern: PatternKind };
  illo: IlloKind;
  words: Record<Difficulty, string[]>;
}

/**
 * Helper so category files stay short. To add a category:
 *   1. create src/data/categories/your-thing.ts exporting defineCategory({...})
 *   2. add it to the list in src/data/categories/index.ts
 */
export function defineCategory(def: CategoryDef): CategoryDef {
  return def;
}

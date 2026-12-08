/**
 * TOP OF THE DOME — design tokens.
 * The same values live as CSS custom properties in app/globals.css;
 * use these when a color has to be passed into SVG or computed in JS.
 */
export const color = {
  orange: "#E66B35",
  mustard: "#F2C14E",
  pink: "#E94E91",
  purple: "#593B8F",
  lavender: "#A58BE8",
  teal: "#4CA99A",
  cream: "#F7E9C9",
  brown: "#30201E",
} as const;

export type BrandColor = keyof typeof color;

/** Pattern styles a card background can use. */
export type PatternKind = "checker" | "sunburst" | "rings" | "stripes" | "dots" | "waves";

export interface CardTheme {
  bg: string;
  /** Pattern ink, drawn at low contrast behind the word. */
  ink: string;
  /** The word itself. */
  text: string;
  /** Hard offset shadow behind the word, for that screen-printed poster look. */
  shadow: string;
  pattern: PatternKind;
}

/**
 * Gameplay card themes. Every pair was chosen for contrast first:
 * the word has to read from across a room.
 */
export const cardThemes: CardTheme[] = [
  { bg: color.purple, ink: color.lavender, text: color.cream, shadow: color.brown, pattern: "sunburst" },
  { bg: color.mustard, ink: color.orange, text: color.brown, shadow: color.cream, pattern: "rings" },
  { bg: color.pink, ink: color.purple, text: color.cream, shadow: color.brown, pattern: "checker" },
  { bg: color.teal, ink: color.purple, text: color.cream, shadow: color.brown, pattern: "waves" },
  { bg: color.cream, ink: color.pink, text: color.brown, shadow: color.mustard, pattern: "dots" },
  { bg: color.brown, ink: color.orange, text: color.mustard, shadow: color.purple, pattern: "stripes" },
  { bg: color.orange, ink: color.mustard, text: color.brown, shadow: color.cream, pattern: "sunburst" },
  { bg: color.lavender, ink: color.purple, text: color.brown, shadow: color.cream, pattern: "checker" },
];

export const motion = {
  /** Springy overshoot for buttons and cards. */
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  wobble: "cubic-bezier(0.68, -0.6, 0.32, 1.6)",
  /** How long CORRECT!/SKIPPED! stays on screen before the next card. */
  feedbackMs: 700,
} as const;

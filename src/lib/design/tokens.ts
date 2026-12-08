/**
 * TOP OF THE DOME — design tokens.
 * The same values live as CSS custom properties in app/globals.css;
 * use these when a color has to be passed into SVG or computed in JS.
 */
export const color = {
  /** Haze Bloom palette: bright 70s poster inks on cream paper. */
  pink: "#E31C79",
  rose: "#E7A08D",
  orange: "#EE5A24",
  lime: "#A9C84B",
  teal: "#3DB5B0",
  tealDeep: "#126F69",
  mustard: "#F2C14E",
  cream: "#FBF2DE",
  /** Outline ink for strokes, borders and hard shadows. */
  brown: "#5A3A2E",
} as const;

export type BrandColor = keyof typeof color;

/** Pattern styles a card background can use. */
export type PatternKind = "checker" | "sunburst" | "rings" | "stripes" | "dots" | "waves" | "spiral";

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
  { bg: color.teal, ink: color.tealDeep, text: color.cream, shadow: color.tealDeep, pattern: "spiral" },
  { bg: color.pink, ink: color.rose, text: color.cream, shadow: color.brown, pattern: "rings" },
  { bg: color.cream, ink: color.rose, text: color.tealDeep, shadow: color.mustard, pattern: "dots" },
  { bg: color.orange, ink: color.mustard, text: color.cream, shadow: color.brown, pattern: "spiral" },
  { bg: color.lime, ink: color.teal, text: color.brown, shadow: color.cream, pattern: "waves" },
  { bg: color.tealDeep, ink: color.teal, text: color.mustard, shadow: color.brown, pattern: "stripes" },
  { bg: color.rose, ink: color.pink, text: color.brown, shadow: color.cream, pattern: "spiral" },
  { bg: color.mustard, ink: color.orange, text: color.brown, shadow: color.cream, pattern: "checker" },
];

export const motion = {
  /** Springy overshoot for buttons and cards. */
  spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  wobble: "cubic-bezier(0.68, -0.6, 0.32, 1.6)",
  /** How long CORRECT!/SKIPPED! stays on screen before the next card. */
  feedbackMs: 700,
} as const;

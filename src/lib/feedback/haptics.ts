/**
 * Haptic feedback through the Vibration API.
 * Works on Android (Chrome, Firefox, Samsung Internet). iOS Safari does not
 * expose vibration to web pages, so on iPhone these calls do nothing.
 */
let enabled = true;

function buzz(pattern: number | number[]) {
  if (!enabled || typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return;
  try {
    navigator.vibrate(pattern);
  } catch {
    /* some browsers throw if called without a prior user gesture */
  }
}

export const haptics = {
  setEnabled(on: boolean) {
    enabled = on;
  },
  supported(): boolean {
    return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  },
  tap: () => buzz(12),
  countdown: () => buzz(30),
  go: () => buzz([60, 40, 60]),
  /** One firm, happy thump. */
  correct: () => buzz([70]),
  /** Two light flutters, clearly different from "correct". */
  skip: () => buzz([25, 50, 25, 50, 25]),
  warn: () => buzz(18),
  timeUp: () => buzz([300, 80, 300]),
};

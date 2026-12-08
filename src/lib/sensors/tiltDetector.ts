/**
 * Pure tilt logic — no browser APIs, so it can be unit tested.
 *
 * Coordinate model
 * ----------------
 * We reduce the phone's full orientation to one number: "pitch", the angle
 * between the screen's normal and the horizon.
 *    0°   screen faces straight out (phone upright on your forehead)
 *  +90°   screen faces the sky
 *  -90°   screen faces the ground
 * It is computed from the gravity direction, so it behaves the same in
 * portrait and landscape and has no gimbal-lock jumps near vertical.
 */

export type TiltAction = "correct" | "skip";

export interface TiltConfig {
  /** Degrees away from the calibrated neutral needed to trigger. */
  threshold: number;
  /** Must come back within this many degrees of neutral before re-arming. */
  neutralZone: number;
  /** Tilt must be held past the threshold this long (ms) — filters jolts. */
  holdMs: number;
  /** Minimum time between two actions (ms). */
  cooldownMs: number;
  /** Neutral calibration is clamped to ±this; beyond it we assume upright. */
  maxBaseline: number;
}

export type Sensitivity = "gentle" | "normal" | "twitchy";

export const SENSITIVITY_PRESETS: Record<Sensitivity, TiltConfig> = {
  gentle: { threshold: 42, neutralZone: 16, holdMs: 90, cooldownMs: 450, maxBaseline: 35 },
  normal: { threshold: 32, neutralZone: 13, holdMs: 70, cooldownMs: 380, maxBaseline: 35 },
  twitchy: { threshold: 23, neutralZone: 10, holdMs: 50, cooldownMs: 320, maxBaseline: 35 },
};

const DEG = 180 / Math.PI;
const RAD = Math.PI / 180;

/**
 * Pitch (degrees) from DeviceOrientationEvent beta/gamma.
 * Derivation: with the W3C Z-X'-Y'' Euler convention, the world "up" vector
 * expressed in device coordinates is (-cosβ·sinγ, sinβ, cosβ·cosγ). Its z
 * component is the sine of the angle between screen normal and horizon.
 */
export function pitchFromOrientation(beta: number, gamma: number): number {
  const z = Math.cos(beta * RAD) * Math.cos(gamma * RAD);
  return Math.asin(Math.max(-1, Math.min(1, z))) * DEG;
}

export class TiltDetector {
  private baseline = 0;
  private armed = true;
  private pendingDir: TiltAction | null = null;
  private pendingSince = 0;
  private lastFire = -Infinity;

  constructor(public config: TiltConfig) {}

  /** Set neutral from the current pitch (e.g. the average over the countdown). */
  calibrate(pitch: number) {
    const { maxBaseline } = this.config;
    this.baseline = Math.abs(pitch) > maxBaseline + 20 ? 0 : Math.max(-maxBaseline, Math.min(maxBaseline, pitch));
    this.armed = true;
    this.pendingDir = null;
  }

  getBaseline() {
    return this.baseline;
  }

  isArmed() {
    return this.armed;
  }

  /** Signed distance from neutral: negative = toward the ground, positive = toward the sky. */
  delta(pitch: number) {
    return pitch - this.baseline;
  }

  /** Feed a smoothed pitch sample. Returns an action at most once per tilt. */
  update(pitch: number, now: number): TiltAction | null {
    const { threshold, neutralZone, holdMs, cooldownMs } = this.config;
    const d = pitch - this.baseline;

    if (!this.armed) {
      if (Math.abs(d) <= neutralZone && now - this.lastFire >= cooldownMs) this.armed = true;
      return null;
    }

    const dir: TiltAction | null = d <= -threshold ? "correct" : d >= threshold ? "skip" : null;
    if (!dir) {
      this.pendingDir = null;
      return null;
    }
    if (this.pendingDir !== dir) {
      this.pendingDir = dir;
      this.pendingSince = now;
    }
    if (now - this.pendingSince >= holdMs) {
      this.armed = false;
      this.pendingDir = null;
      this.lastFire = now;
      return dir;
    }
    return null;
  }
}

/** Exponential moving average for noisy sensor input. */
export function smooth(prev: number | null, next: number, alpha = 0.35): number {
  return prev === null ? next : prev + alpha * (next - prev);
}

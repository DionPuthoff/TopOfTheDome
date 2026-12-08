"use client";
import { useCallback, useEffect, useRef } from "react";
import { pitchFromOrientation, smooth, TiltDetector, type TiltAction, type TiltConfig } from "./tiltDetector";

interface Sample {
  t: number;
  pitch: number;
}

/**
 * Streams smoothed pitch from the orientation sensor while `listening` is
 * true, and (when `armed`) turns tilts into correct/skip actions.
 */
export function useTilt({
  listening,
  armed,
  config,
  onAction,
}: {
  listening: boolean;
  armed: boolean;
  config: TiltConfig;
  onAction?: (a: TiltAction) => void;
}) {
  const detector = useRef<TiltDetector>(new TiltDetector(config));
  const pitch = useRef<number | null>(null);
  const history = useRef<Sample[]>([]);
  const lastEventAt = useRef(0);
  const armedRef = useRef(armed);
  const onActionRef = useRef(onAction);

  armedRef.current = armed;
  onActionRef.current = onAction;

  useEffect(() => {
    detector.current.config = config;
  }, [config]);

  useEffect(() => {
    if (!listening || typeof window === "undefined") return;
    const onEvent = (e: DeviceOrientationEvent) => {
      if (typeof e.beta !== "number" || typeof e.gamma !== "number") return;
      const now = performance.now();
      lastEventAt.current = now;
      const p = smooth(pitch.current, pitchFromOrientation(e.beta, e.gamma));
      pitch.current = p;
      const h = history.current;
      h.push({ t: now, pitch: p });
      while (h.length && now - h[0].t > 600) h.shift();
      if (armedRef.current) {
        const action = detector.current.update(p, now);
        if (action) onActionRef.current?.(action);
      }
    };
    window.addEventListener("deviceorientation", onEvent);
    return () => window.removeEventListener("deviceorientation", onEvent);
  }, [listening]);

  /** Neutral = average pitch over the last ~half second. */
  const calibrate = useCallback(() => {
    const h = history.current;
    const avg = h.length ? h.reduce((s, x) => s + x.pitch, 0) / h.length : (pitch.current ?? 0);
    detector.current.calibrate(avg);
    return detector.current.getBaseline();
  }, []);

  /** Is the phone currently held roughly upright and steady? */
  const isSteadyUpright = useCallback((maxTilt = 28, maxWobble = 9) => {
    const h = history.current;
    if (h.length < 8 || performance.now() - lastEventAt.current > 300) return false;
    let min = Infinity;
    let max = -Infinity;
    for (const s of h) {
      min = Math.min(min, s.pitch);
      max = Math.max(max, s.pitch);
    }
    const cur = h[h.length - 1].pitch;
    return Math.abs(cur) <= maxTilt && max - min <= maxWobble;
  }, []);

  return { calibrate, isSteadyUpright, pitch, detector };
}

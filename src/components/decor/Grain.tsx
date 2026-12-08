"use client";
import { useId } from "react";
import { safeId } from "@/lib/hooks/useReducedMotion";

/** Risograph-style paper grain laid over a screen. Static, so it costs nothing per frame. */
export default function Grain({ opacity = 0.3 }: { opacity?: number }) {
  const id = safeId(useId());
  return (
    <svg className="grain" style={{ opacity }} aria-hidden="true">
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0.19  0 0 0 0 0.13  0 0 0 0 0.12  0 0 0 0.6 0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

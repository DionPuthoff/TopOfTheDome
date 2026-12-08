import type { ReactNode } from "react";
import type { IlloKind } from "@/data/types";
import { color as c } from "@/lib/design/tokens";

const S = { stroke: c.brown, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Hand-drawn sleeve art, one per category. */
export default function CategoryIllo({ kind, size = 72 }: { kind: IlloKind; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="illo">
      {ILLOS[kind]}
    </svg>
  );
}

const ILLOS: Record<IlloKind, ReactNode> = {
  clapper: (
    <g {...S}>
      <rect x="14" y="40" width="72" height="46" rx="6" fill={c.cream} />
      <path d="M14 40 L84 22 L88 36 L18 54 Z" fill={c.brown} transform="rotate(-8 14 40)" />
      <path d="M26 36 L34 48 M44 31 L52 43 M62 26 L70 38" stroke={c.cream} strokeWidth={5} transform="rotate(-8 14 40)" />
      <path d="M44 56 L62 64 L44 72 Z" fill={c.pink} />
    </g>
  ),
  vinyl: (
    <g {...S}>
      <circle cx="50" cy="50" r="40" fill={c.brown} />
      <circle cx="50" cy="50" r="30" fill="none" stroke={c.cream} strokeWidth={1.5} opacity={0.4} />
      <circle cx="50" cy="50" r="22" fill="none" stroke={c.cream} strokeWidth={1.5} opacity={0.4} />
      <circle cx="50" cy="50" r="14" fill={c.mustard} />
      <circle cx="50" cy="50" r="3" fill={c.brown} stroke="none" />
      <path d="M26 30 Q34 22 44 20" fill="none" stroke={c.cream} strokeWidth={3} opacity={0.7} />
    </g>
  ),
  sunglasses: (
    <g {...S}>
      <path d="M10 40 H90" fill="none" />
      <path d="M14 40 H44 V52 C44 64 36 70 29 70 C20 70 14 62 14 52 Z" fill={c.pink} />
      <path d="M56 40 H86 V52 C86 64 80 70 71 70 C64 70 56 64 56 52 Z" fill={c.pink} />
      <path d="M44 46 Q50 40 56 46" fill="none" />
      <path d="M20 48 L30 58" stroke={c.cream} strokeWidth={3} />
      <path d="M62 48 L72 58" stroke={c.cream} strokeWidth={3} />
      <path d="M50 14 L53 22 L61 22 L55 27 L57 35 L50 30 L43 35 L45 27 L39 22 L47 22 Z" fill={c.mustard} strokeWidth={3} />
    </g>
  ),
  paw: (
    <g {...S}>
      <ellipse cx="50" cy="64" rx="22" ry="18" fill={c.mustard} />
      <ellipse cx="24" cy="42" rx="9" ry="12" fill={c.mustard} transform="rotate(-20 24 42)" />
      <ellipse cx="40" cy="28" rx="9" ry="12" fill={c.mustard} />
      <ellipse cx="60" cy="28" rx="9" ry="12" fill={c.mustard} />
      <ellipse cx="76" cy="42" rx="9" ry="12" fill={c.mustard} transform="rotate(20 76 42)" />
    </g>
  ),
  pizza: (
    <g {...S}>
      <path d="M50 92 L14 20 Q50 4 86 20 Z" fill={c.mustard} />
      <path d="M14 20 Q50 4 86 20 L82 28 Q50 14 18 28 Z" fill={c.orange} />
      <circle cx="40" cy="40" r="7" fill={c.pink} strokeWidth={3.5} />
      <circle cx="60" cy="46" r="7" fill={c.pink} strokeWidth={3.5} />
      <circle cx="49" cy="66" r="6" fill={c.pink} strokeWidth={3.5} />
      <path d="M30 32 l4 3 M66 33 l-3 4 M56 62 l4 2" stroke={c.teal} strokeWidth={4} />
    </g>
  ),
  ball: (
    <g {...S}>
      <circle cx="50" cy="50" r="38" fill={c.orange} />
      <path d="M12 50 H88 M50 12 V88" fill="none" />
      <path d="M24 22 Q42 50 24 78 M76 22 Q58 50 76 78" fill="none" />
    </g>
  ),
  lamp: (
    <g {...S}>
      <path d="M36 88 H64 L60 78 H40 Z" fill={c.brown} />
      <path d="M40 78 C30 60 32 40 40 22 C44 12 56 12 60 22 C68 40 70 60 60 78 Z" fill={c.pink} />
      <ellipse cx="46" cy="36" rx="5" ry="7" fill={c.mustard} strokeWidth={3} />
      <ellipse cx="55" cy="56" rx="6" ry="8" fill={c.mustard} strokeWidth={3} />
      <circle cx="47" cy="66" r="3.5" fill={c.mustard} strokeWidth={2.5} />
    </g>
  ),
  joystick: (
    <g {...S}>
      <path d="M16 66 Q16 54 28 54 H72 Q84 54 84 66 V76 Q84 84 76 84 H24 Q16 84 16 76 Z" fill={c.teal} />
      <path d="M46 54 V30 H54 V54" fill={c.brown} />
      <circle cx="50" cy="24" r="12" fill={c.pink} />
      <circle cx="70" cy="68" r="5" fill={c.mustard} strokeWidth={3.5} />
    </g>
  ),
  globe: (
    <g {...S}>
      <circle cx="50" cy="50" r="38" fill={c.teal} />
      <path d="M30 26 Q40 34 34 44 Q26 52 34 62 Q40 70 36 80" fill="none" stroke={c.brown} />
      <path d="M52 16 Q46 26 56 32 Q70 36 66 48 Q62 60 74 66" fill="none" />
      <path d="M38 34 Q46 38 44 48 Q40 56 48 58" fill={c.mustard} strokeWidth={3.5} />
      <path d="M60 52 Q70 52 74 60 Q70 72 60 68 Z" fill={c.mustard} strokeWidth={3.5} />
    </g>
  ),
  cursor: (
    <g {...S}>
      <path d="M26 12 L26 76 L42 62 L54 88 L66 82 L54 58 L76 58 Z" fill={c.cream} />
      <path d="M78 14 l4 8 l8 1 l-6 6 l2 8 l-8-4 l-8 4 l2-8 l-6-6 l8-1 Z" fill={c.mustard} strokeWidth={3} />
    </g>
  ),
  bust: (
    <g {...S}>
      <path d="M22 90 Q22 66 40 62 L60 62 Q78 66 78 90 Z" fill={c.lavender} />
      <path d="M50 64 C34 64 28 50 30 36 C32 20 44 14 54 16 C66 18 72 30 70 42 C68 56 62 64 50 64 Z" fill={c.cream} />
      <path d="M30 34 Q28 12 52 12 Q74 12 72 34 Q64 24 50 26 Q38 26 30 34 Z" fill={c.brown} />
      <path d="M58 40 Q62 46 58 48" fill="none" strokeWidth={3.5} />
      <path d="M42 58 Q50 60 56 56" fill="none" strokeWidth={3} />
    </g>
  ),
  dice: (
    <g {...S}>
      <rect x="16" y="28" width="46" height="46" rx="9" fill={c.cream} transform="rotate(-12 39 51)" />
      <rect x="46" y="18" width="38" height="38" rx="8" fill={c.pink} transform="rotate(14 65 37)" />
      <g fill={c.brown} stroke="none">
        <circle cx="30" cy="44" r="4.5" />
        <circle cx="40" cy="54" r="4.5" />
        <circle cx="50" cy="64" r="4.5" />
        <circle cx="60" cy="32" r="4" />
        <circle cx="72" cy="42" r="4" />
      </g>
    </g>
  ),
};

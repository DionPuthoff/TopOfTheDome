import { useId } from "react";
import { color as c } from "@/lib/design/tokens";
import { safeId } from "@/lib/hooks/useReducedMotion";
import { Flower } from "./shapes";

const AFRO_BUMPS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2;
  return { x: 88 + Math.cos(a) * 50, y: 80 + Math.sin(a) * 48 };
});

/**
 * A groovy side-profile head wearing the phone on its forehead.
 * mode "hold" bobs gently; "down"/"up" animate the tilt gestures.
 */
export default function PhoneHead({
  mode = "hold",
  label,
  size = 200,
  className = "",
}: {
  mode?: "hold" | "down" | "up";
  label?: string;
  size?: number;
  className?: string;
}) {
  const clipId = safeId(useId());
  return (
    <figure className={`phonehead phonehead--${mode} ${className}`} style={{ width: size }}>
      <svg viewBox="0 0 200 200" width="100%" aria-hidden="true">
        <defs>
          {/* keeps the hair off the front of the face, so only the phone sits on the forehead */}
          <clipPath id={clipId}>
            <path d="M0 0 H200 V30 H121 V128 H200 V200 H0 Z" />
          </clipPath>
        </defs>
        {/* shoulders */}
        <path d="M30 200 Q36 164 82 160 L118 160 Q164 164 170 200 Z" fill={c.teal} stroke={c.brown} strokeWidth={5} />
        <g className="phonehead-head">
          <rect x="84" y="128" width="28" height="40" fill={c.cream} stroke={c.brown} strokeWidth={5} />
          {/* afro */}
          <g fill={c.brown} clipPath={`url(#${clipId})`}>
            <circle cx="88" cy="80" r="50" />
            {AFRO_BUMPS.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={15} />
            ))}
          </g>
          {/* face profile, looking right */}
          <path
            d="M96 46 C116 40 134 46 136 62 C137 72 136 80 140 88 C146 96 152 100 146 104 C142 106 140 108 142 112 C144 116 140 118 138 120 C140 124 138 130 130 134 C120 140 104 140 96 130 C86 116 84 60 96 46 Z"
            fill={c.cream}
            stroke={c.brown}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path d="M118 84 Q124 88 130 84" fill="none" stroke={c.brown} strokeWidth={4} strokeLinecap="round" />
          <path d="M128 118 Q134 120 138 116" fill="none" stroke={c.pink} strokeWidth={4} strokeLinecap="round" />
          <circle cx="114" cy="100" r="6" fill={c.pink} opacity={0.5} />
          {/* the phone, seen edge-on, screen facing out */}
          <g className="phonehead-phone">
            <rect x="135" y="22" width="14" height="58" rx="5" fill="#8F8C88" stroke={c.brown} strokeWidth={3} />
            <rect x="144" y="27" width="4" height="48" rx="2" fill="#D8D5CF" />
            <g className="phonehead-glow" stroke={c.mustard} strokeWidth={4} strokeLinecap="round">
              <path d="M158 34 L172 30" />
              <path d="M160 51 L178 51" />
              <path d="M158 68 L172 72" />
            </g>
          </g>
          <g transform="translate(46 36) rotate(-12)">
            <Flower size={34} fill={c.pink} />
          </g>
        </g>
      </svg>
      {label && <figcaption className="phonehead-label">{label}</figcaption>}
    </figure>
  );
}

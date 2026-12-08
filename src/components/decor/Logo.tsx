"use client";
import { useId } from "react";
import { color } from "@/lib/design/tokens";
import { safeId, useReducedMotion } from "@/lib/hooks/useReducedMotion";

const groovy = {
  fontFamily: "var(--font-fraunces), 'Fraunces', 'Cooper Black', Georgia, serif",
  fontWeight: 900,
  fontVariationSettings: "'SOFT' 100, 'WONK' 1, 'opsz' 144",
} as const;

/**
 * The TOP OF THE DOME wordmark: arched "TOP OF THE" riding a rainbow dome,
 * with a melting, echo-layered "DOME" that slowly warps like hot vinyl.
 */
export default function Logo({ className, animated = true }: { className?: string; animated?: boolean }) {
  const id = safeId(useId());
  const reduced = useReducedMotion();
  const live = animated && !reduced;
  const arches = [color.pink, color.orange, color.mustard, color.teal, color.lavender];

  return (
    <svg viewBox="0 0 400 290" className={className} role="img" aria-label="Top of the Dome">
      <defs>
        <path id={`${id}-arc`} d="M38 214 A162 162 0 0 1 362 214" />
        <filter id={`${id}-melt`} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.011 0.022" numOctaves={2} seed={7} result="noise">
            {live && <animate attributeName="baseFrequency" dur="9s" values="0.011 0.022;0.018 0.03;0.011 0.022" repeatCount="indefinite" />}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={live ? 9 : 6} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      {/* the dome */}
      <g transform="translate(200 214)">
        {arches.map((c, i) => {
          const r = 138 - i * 22;
          return <path key={c} d={`M${-r} 0 A${r} ${r} 0 0 1 ${r} 0 Z`} fill={c} stroke={color.brown} strokeWidth={4} />;
        })}
        <circle r={22} cy={0} fill={color.cream} stroke={color.brown} strokeWidth={4} />
      </g>

      {/* TOP OF THE, riding the arc */}
      <text
        style={{ ...groovy, letterSpacing: "0.06em" }}
        fontSize={38}
        fill={color.cream}
        stroke={color.brown}
        strokeWidth={9}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        <textPath href={`#${id}-arc`} startOffset="50%" textAnchor="middle">
          TOP OF THE
        </textPath>
      </text>

      {/* DOME, with psychedelic echo layers */}
      <g filter={`url(#${id}-melt)`} style={groovy}>
        {[
          { dx: 12, dy: 12, fill: color.purple },
          { dx: 8, dy: 8, fill: color.pink },
          { dx: 4, dy: 4, fill: color.orange },
        ].map((l) => (
          <text
            key={l.fill}
            x={200 + l.dx}
            y={268 + l.dy}
            fontSize={128}
            textAnchor="middle"
            textLength={348}
            lengthAdjust="spacingAndGlyphs"
            fill={l.fill}
            stroke={color.brown}
            strokeWidth={6}
            paintOrder="stroke"
            strokeLinejoin="round"
          >
            DOME
          </text>
        ))}
        <text
          x={200}
          y={268}
          fontSize={128}
          textAnchor="middle"
          textLength={348}
          lengthAdjust="spacingAndGlyphs"
          fill={color.mustard}
          stroke={color.brown}
          strokeWidth={7}
          paintOrder="stroke"
          strokeLinejoin="round"
        >
          DOME
        </text>
      </g>
    </svg>
  );
}

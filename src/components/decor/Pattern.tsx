import type { CSSProperties } from "react";
import type { PatternKind } from "@/lib/design/tokens";
import { WavyChecker } from "./shapes";
import { spiralPaths } from "./spiral";

interface PatternProps {
  kind: PatternKind;
  ink: string;
  bg: string;
  className?: string;
  style?: CSSProperties;
  /** Opacity of the ink layer. Keep it low behind text. */
  strength?: number;
}

/** Full-bleed background patterns for cards and screens. */
export default function Pattern({ kind, ink, bg, className, style, strength = 0.35 }: PatternProps) {
  const common = {
    className,
    style: { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } as CSSProperties,
    "aria-hidden": true as const,
  };

  if (kind === "checker") {
    return (
      <div {...common}>
        <WavyChecker a={bg} b={ink} cols={7} rows={12} amp={2.4} freq={2} style={{ width: "100%", height: "100%", opacity: strength * 1.4 }} />
      </div>
    );
  }

  return (
    <svg {...common} viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="200" fill={bg} />
      <g opacity={strength} fill={ink} stroke={ink}>
        {kind === "spiral" &&
          spiralPaths(100, 100, 320, 16, 1.8)
            .filter((_, i) => i % 2 === 0)
            .map((d, i) => <path key={i} d={d} stroke="none" />)}
        {kind === "sunburst" &&
          Array.from({ length: 18 }, (_, i) => (
            <path key={i} d="M100 100 L92 -140 L108 -140 Z" transform={`rotate(${i * 20} 100 100)`} stroke="none" />
          ))}
        {kind === "rings" &&
          Array.from({ length: 9 }, (_, i) => (
            <circle key={i} cx={100} cy={100} r={14 + i * 18} fill="none" strokeWidth={8} />
          ))}
        {kind === "stripes" &&
          Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${i * 20} C30 ${i * 20 - 14} 70 ${i * 20 + 14} 110 ${i * 20} S190 ${i * 20 - 14} 230 ${i * 20}`}
              fill="none"
              strokeWidth={7}
            />
          ))}
        {kind === "dots" &&
          Array.from({ length: 8 }, (_, r) =>
            Array.from({ length: 8 }, (_, c) => (
              <circle key={`${r}-${c}`} cx={12 + c * 25 + (r % 2) * 12} cy={12 + r * 25} r={6} stroke="none" />
            )),
          )}
        {kind === "waves" &&
          Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${i * 16} Q15 ${i * 16 - 10} 40 ${i * 16} T90 ${i * 16} T140 ${i * 16} T190 ${i * 16} T240 ${i * 16}`}
              fill="none"
              strokeWidth={5}
              strokeLinecap="round"
            />
          ))}
      </g>
    </svg>
  );
}

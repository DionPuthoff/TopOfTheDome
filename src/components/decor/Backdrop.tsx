import type { CSSProperties } from "react";
import { color } from "@/lib/design/tokens";
import Grain from "./Grain";
import { Flower, Smiley, Star } from "./shapes";
import { spiralPaths } from "./spiral";

type Variant = "home" | "tealDeep" | "orange" | "teal" | "pink";

/** Each screen gets the same spiral in its own color order so screens feel related but distinct. */
const VARIANTS: Record<Variant, { bands: string[]; cy: number; twist: number }> = {
  home: { bands: [color.pink, color.rose, color.orange, color.lime, color.teal], cy: 350, twist: 2 },
  tealDeep: { bands: [color.tealDeep, color.teal, color.tealDeep, color.lime], cy: 300, twist: 1.8 },
  orange: { bands: [color.orange, color.mustard, color.rose, color.orange, color.pink], cy: 260, twist: 2.2 },
  teal: { bands: [color.teal, color.lime, color.teal, color.rose], cy: 330, twist: 2 },
  pink: { bands: [color.pink, color.rose, color.pink, color.orange], cy: 330, twist: 2.4 },
};

interface Floater {
  kind: "star" | "flower" | "smiley";
  top: string;
  left: string;
  size: number;
  delay: number;
  dur: number;
  fill?: string;
}

const DEFAULT_FLOATERS: Floater[] = [
  { kind: "flower", top: "11%", left: "4%", size: 58, delay: 0, dur: 7, fill: color.pink },
  { kind: "star", top: "15%", left: "82%", size: 36, delay: 1.2, dur: 6, fill: color.mustard },
  { kind: "flower", top: "63%", left: "79%", size: 66, delay: 0.6, dur: 8, fill: color.mustard },
  { kind: "smiley", top: "70%", left: "5%", size: 56, delay: 1.6, dur: 9 },
  { kind: "star", top: "44%", left: "90%", size: 24, delay: 0.3, dur: 5, fill: color.cream },
];

/**
 * Full-screen Haze Bloom backdrop: a slowly turning spiral of outlined
 * color bands, floating flowers, and paper grain on top.
 */
export default function Backdrop({
  variant = "home",
  floaters = DEFAULT_FLOATERS,
}: {
  variant?: Variant;
  floaters?: Floater[] | false;
}) {
  const v = VARIANTS[variant];
  const paths = spiralPaths(195, v.cy, 1000, v.bands.length * 4, v.twist);
  return (
    <div className="backdrop" style={{ background: v.bands[0] }} aria-hidden="true">
      <svg className="backdrop-spiral" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <g className="backdrop-spiral-spin" style={{ transformOrigin: `195px ${v.cy}px` } as CSSProperties}>
          {paths.map((d, i) => (
            <path key={i} d={d} fill={v.bands[i % v.bands.length]} stroke={color.brown} strokeWidth={2} />
          ))}
        </g>
      </svg>
      {floaters &&
        floaters.map((f, i) => {
          const style = {
            top: f.top,
            left: f.left,
            animationDelay: `${f.delay}s`,
            animationDuration: `${f.dur}s`,
          } as CSSProperties;
          return (
            <div key={i} className="floater" style={style}>
              {f.kind === "star" && <Star size={f.size} fill={f.fill} />}
              {f.kind === "flower" && <Flower size={f.size} fill={f.fill} />}
              {f.kind === "smiley" && <Smiley size={f.size} />}
            </div>
          );
        })}
      <Grain />
    </div>
  );
}

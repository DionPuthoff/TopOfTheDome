import type { CSSProperties } from "react";
import { color } from "@/lib/design/tokens";
import { Blob, Flower, Smiley, Star, Sunburst, WavyChecker } from "./shapes";

type Variant = "home" | "purple" | "orange" | "teal" | "pink";

const BASE: Record<Variant, { bg: string; rays: string; blobA: string; blobB: string }> = {
  home: { bg: color.purple, rays: "#6A4AA3", blobA: color.pink, blobB: color.orange },
  purple: { bg: color.purple, rays: "#654599", blobA: color.lavender, blobB: color.pink },
  orange: { bg: color.orange, rays: "#EE7C48", blobA: color.mustard, blobB: color.pink },
  teal: { bg: color.teal, rays: "#58B5A6", blobA: color.mustard, blobB: color.lavender },
  pink: { bg: color.pink, rays: "#EE62A0", blobA: color.mustard, blobB: color.purple },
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
  { kind: "flower", top: "7%", left: "6%", size: 54, delay: 0, dur: 7, fill: color.pink },
  { kind: "star", top: "12%", left: "80%", size: 44, delay: 1.2, dur: 6 },
  { kind: "star", top: "38%", left: "88%", size: 28, delay: 0.4, dur: 5, fill: color.cream },
  { kind: "flower", top: "56%", left: "2%", size: 40, delay: 2, dur: 8, fill: color.teal },
  { kind: "smiley", top: "74%", left: "80%", size: 58, delay: 0.8, dur: 9 },
  { kind: "star", top: "84%", left: "10%", size: 34, delay: 1.6, dur: 6, fill: color.pink },
];

/**
 * Animated psychedelic backdrop for menu screens. Everything moves with
 * transform only so it stays smooth on phones.
 */
export default function Backdrop({
  variant = "purple",
  floaters = DEFAULT_FLOATERS,
  checkerFloor = false,
}: {
  variant?: Variant;
  floaters?: Floater[] | false;
  checkerFloor?: boolean;
}) {
  const b = BASE[variant];
  return (
    <div className="backdrop" style={{ background: b.bg }} aria-hidden="true">
      <div className="backdrop-rays">
        <Sunburst size="100%" fill={b.rays} rays={28} />
      </div>
      <Blob className="backdrop-blob backdrop-blob--a" fill={b.blobA} variant={0} size="70vmin" />
      <Blob className="backdrop-blob backdrop-blob--b" fill={b.blobB} variant={2} size="60vmin" />
      {checkerFloor && (
        <div className="backdrop-floor">
          <WavyChecker a={color.cream} b={color.brown} cols={10} rows={4} amp={4} freq={1.2} style={{ width: "100%", height: "100%" }} />
        </div>
      )}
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
    </div>
  );
}

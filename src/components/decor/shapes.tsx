/**
 * Reusable psychedelic decorations: stars, flowers, smileys, blobs,
 * sunbursts, squiggles and warped checkerboards. All hand-built SVG,
 * all colored from the brand palette.
 */
import type { CSSProperties } from "react";
import { color } from "@/lib/design/tokens";

interface ShapeProps {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  fill?: string;
  stroke?: string;
}

function starPoints(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    out.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return out.join(" ");
}

export function Star({ size = 48, className, style, fill = color.mustard, stroke = color.brown }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden="true">
      <polygon points={starPoints(50, 54, 46, 21)} fill={fill} stroke={stroke} strokeWidth={6} strokeLinejoin="round" />
      <polygon points={starPoints(50, 54, 30, 13)} fill="none" stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" opacity={0.35} />
    </svg>
  );
}

export function Flower({
  size = 56,
  className,
  style,
  fill = color.pink,
  stroke = color.brown,
  center = color.mustard,
  petals = 8,
}: ShapeProps & { center?: string; petals?: number }) {
  const items = Array.from({ length: petals }, (_, i) => (360 / petals) * i);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden="true">
      <g stroke={stroke} strokeWidth={4.5}>
        {items.map((deg) => (
          <ellipse key={deg} cx={50} cy={24} rx={13} ry={22} fill={fill} transform={`rotate(${deg} 50 50)`} />
        ))}
        <circle cx={50} cy={50} r={17} fill={center} />
      </g>
      <circle cx={44} cy={45} r={4} fill={color.cream} opacity={0.8} />
    </svg>
  );
}

/** A grinning smiley whose bottom edge is melting off. */
export function Smiley({ size = 64, className, style, fill = color.mustard, stroke = color.brown }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 112" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path
        d="M10 50 A40 40 0 0 1 90 50 C90 62 88 70 84 76 C82 80 82 92 76 92 C70 92 72 82 66 84 C60 86 62 104 54 104 C46 104 50 88 42 86 C34 84 36 96 28 96 C20 96 24 82 18 76 C13 70 10 62 10 50 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <ellipse cx={36} cy={42} rx={6} ry={10} fill={stroke} />
      <ellipse cx={64} cy={42} rx={6} ry={10} fill={stroke} />
      <path d="M26 58 Q50 84 74 58" fill="none" stroke={stroke} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
}

const BLOBS = [
  "M48 6C68 4 92 18 94 42C96 66 80 92 54 94C28 96 6 78 6 52C6 28 26 8 48 6Z",
  "M56 4C80 10 98 34 90 58C82 82 60 98 36 90C12 82 2 58 10 34C18 12 34 -2 56 4Z",
  "M40 8C60 -2 90 10 94 36C98 60 88 88 60 94C34 100 8 84 4 58C0 34 20 18 40 8Z",
];

export function Blob({ size = 120, className, style, fill = color.lavender, variant = 0 }: ShapeProps & { variant?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden="true">
      <path d={BLOBS[variant % BLOBS.length]} fill={fill} />
    </svg>
  );
}

export function Sunburst({
  size = 200,
  className,
  style,
  fill = color.mustard,
  rays = 24,
}: ShapeProps & { rays?: number }) {
  const step = 360 / rays;
  return (
    <svg viewBox="-100 -100 200 200" width={size} height={size} className={className} style={style} aria-hidden="true">
      {Array.from({ length: rays }, (_, i) => (
        <path key={i} d="M0 0 L-9 -100 L9 -100 Z" fill={fill} transform={`rotate(${i * step})`} />
      ))}
    </svg>
  );
}

export function Squiggle({ width = 160, className, style, stroke = color.pink }: { width?: number; className?: string; style?: CSSProperties; stroke?: string }) {
  return (
    <svg viewBox="0 0 160 24" width={width} height={(width / 160) * 24} className={className} style={style} aria-hidden="true">
      <path
        d="M4 12 C14 0 24 0 34 12 S54 24 64 12 S84 0 94 12 S114 24 124 12 S144 0 156 12"
        fill="none"
        stroke={stroke}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Builds a checkerboard whose grid lines are bent by sine waves. */
function wavyCheckerPath(cols: number, rows: number, amp: number, freq: number): string {
  const W = 100;
  const H = 100;
  const cw = W / cols;
  const ch = H / rows;
  const warp = (x: number, y: number): [number, number] => [
    x + amp * Math.sin((y / H) * Math.PI * 2 * freq),
    y + amp * Math.sin((x / W) * Math.PI * 2 * freq),
  ];
  const seg = 4;
  let d = "";
  for (let r = -1; r <= rows; r++) {
    for (let c = -1; c <= cols; c++) {
      if ((r + c) % 2 !== 0) continue;
      const x0 = c * cw;
      const y0 = r * ch;
      const pts: [number, number][] = [];
      for (let i = 0; i < seg; i++) pts.push(warp(x0 + (cw * i) / seg, y0));
      for (let i = 0; i < seg; i++) pts.push(warp(x0 + cw, y0 + (ch * i) / seg));
      for (let i = 0; i < seg; i++) pts.push(warp(x0 + cw - (cw * i) / seg, y0 + ch));
      for (let i = 0; i < seg; i++) pts.push(warp(x0, y0 + ch - (ch * i) / seg));
      d += "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";
    }
  }
  return d;
}

const checkerCache = new Map<string, string>();
function cachedChecker(cols: number, rows: number, amp: number, freq: number) {
  const key = `${cols}-${rows}-${amp}-${freq}`;
  let d = checkerCache.get(key);
  if (!d) {
    d = wavyCheckerPath(cols, rows, amp, freq);
    checkerCache.set(key, d);
  }
  return d;
}

export function WavyChecker({
  className,
  style,
  a = color.cream,
  b = color.brown,
  cols = 8,
  rows = 8,
  amp = 3.5,
  freq = 1.5,
}: {
  className?: string;
  style?: CSSProperties;
  a?: string;
  b?: string;
  cols?: number;
  rows?: number;
  amp?: number;
  freq?: number;
}) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={className} style={style} aria-hidden="true">
      <rect x={-10} y={-10} width={120} height={120} fill={a} />
      <path d={cachedChecker(cols, rows, amp, freq)} fill={b} />
    </svg>
  );
}

/** Concentric rainbow arches: the "dome". */
export function RainbowDome({
  className,
  style,
  colors = [color.pink, color.orange, color.mustard, color.teal, color.lavender],
}: {
  className?: string;
  style?: CSSProperties;
  colors?: string[];
}) {
  const band = 100 / (colors.length * 2 + 1);
  return (
    <svg viewBox="0 0 200 100" className={className} style={style} aria-hidden="true">
      {colors.map((c, i) => {
        const r = 100 - i * band;
        return <path key={c + i} d={`M${100 - r} 100 A${r} ${r} 0 0 1 ${100 + r} 100 Z`} fill={c} stroke={color.brown} strokeWidth={2.5} />;
      })}
    </svg>
  );
}

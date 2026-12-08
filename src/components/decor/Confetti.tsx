"use client";
import { useMemo, type CSSProperties } from "react";
import { color } from "@/lib/design/tokens";
import { Flower, Star } from "./shapes";

const COLORS = [color.pink, color.mustard, color.orange, color.teal, color.lavender, color.cream];

/** Stars, flowers and paper bits raining down. Pure CSS animation. */
export default function Confetti({ count = 46 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const kind = i % 5 === 0 ? "star" : i % 7 === 0 ? "flower" : "bit";
        return {
          kind,
          left: Math.random() * 100,
          delay: Math.random() * 2.2,
          dur: 2.6 + Math.random() * 2.4,
          spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 540),
          drift: (Math.random() - 0.5) * 120,
          size: kind === "bit" ? 8 + Math.random() * 10 : 20 + Math.random() * 16,
          fill: COLORS[i % COLORS.length],
        };
      }),
    [count],
  );

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => {
        const style = {
          left: `${p.left}%`,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.dur}s`,
          "--spin": `${p.spin}deg`,
          "--drift": `${p.drift}px`,
        } as CSSProperties;
        return (
          <span key={i} className="confetti-piece" style={style}>
            {p.kind === "star" && <Star size={p.size} fill={p.fill} />}
            {p.kind === "flower" && <Flower size={p.size} fill={p.fill} />}
            {p.kind === "bit" && (
              <span className="confetti-bit" style={{ width: p.size, height: p.size * 0.55, background: p.fill }} />
            )}
          </span>
        );
      })}
    </div>
  );
}

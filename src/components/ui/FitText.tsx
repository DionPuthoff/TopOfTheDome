"use client";
import { useLayoutEffect, useRef, type CSSProperties } from "react";

/**
 * Renders text as large as it can be while still fitting its box.
 * Lines only break between words, never inside one.
 */
export default function FitText({
  text,
  className,
  style,
  max = 360,
  min = 18,
}: {
  text: string;
  className?: string;
  style?: CSSProperties;
  max?: number;
  min?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const el = inner.current;
    if (!b || !el) return;

    const fit = () => {
      const W = b.clientWidth;
      const H = b.clientHeight;
      if (!W || !H) return;
      let lo = min;
      let hi = max;
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) / 2;
        el.style.fontSize = `${mid}px`;
        const fits = el.scrollWidth <= W + 0.5 && el.offsetHeight <= H + 0.5;
        if (fits) lo = mid;
        else hi = mid;
      }
      el.style.fontSize = `${Math.floor(lo)}px`;
    };

    fit();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    ro?.observe(b);
    // Re-fit once the display font finishes loading (metrics change).
    if (typeof document !== "undefined" && document.fonts?.ready) void document.fonts.ready.then(fit);
    return () => ro?.disconnect();
  }, [text, max, min]);

  return (
    <div ref={box} className={`fit-box ${className ?? ""}`} style={style}>
      <span ref={inner} className="fit-text">
        {text}
      </span>
    </div>
  );
}

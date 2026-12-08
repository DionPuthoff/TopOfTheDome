"use client";
import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Keeps a line of display type on screen: if its natural width is wider
 * than the space its parent gives it, the font size steps down until it
 * fits. Children sized in `em` scale with it. Never grows past the CSS size.
 *
 * `slack` reserves room for things scrollWidth can't see, like text-shadow
 * outlines and rotation (0.9 = use at most 90% of the space).
 */
export default function Fit({
  children,
  className = "",
  style,
  slack = 0.96,
  min = 0.45,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  slack?: number;
  min?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fit = () => {
      const parent = el.parentElement;
      if (!parent) return;
      el.style.fontSize = "";
      const cs = getComputedStyle(parent);
      const avail = (parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * slack;
      const need = el.scrollWidth;
      if (avail > 0 && need > avail) {
        const base = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.max(base * min, (base * avail) / need)}px`;
      }
    };

    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", fit);
    if (document.fonts?.ready) void document.fonts.ready.then(fit);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("orientationchange", fit);
    };
  }, [children, slack, min]);

  return (
    <span ref={ref} className={`fit-line ${className}`} style={style}>
      {children}
    </span>
  );
}

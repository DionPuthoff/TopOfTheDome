import { color } from "@/lib/design/tokens";

/** Small circular countdown with a squiggly progress ring. */
export default function Timer({ remainingMs, totalMs }: { remainingMs: number; totalMs: number }) {
  const secs = Math.max(0, Math.ceil(remainingMs / 1000));
  const frac = Math.max(0, Math.min(1, remainingMs / totalMs));
  const r = 26;
  const circ = 2 * Math.PI * r;
  const warning = secs <= 10;
  return (
    <div className={`timer ${warning ? "is-warning" : ""}`} role="timer" aria-label={`${secs} seconds left`}>
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <circle cx="32" cy="32" r="30" fill={color.brown} />
        <circle cx="32" cy="32" r={r} fill="none" stroke={color.cream} strokeOpacity={0.18} strokeWidth={6} />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={warning ? color.pink : color.mustard}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - frac)}
          transform="rotate(-90 32 32)"
        />
      </svg>
      <span className="timer-num">{secs}</span>
    </div>
  );
}

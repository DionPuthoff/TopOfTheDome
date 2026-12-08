/** Small line icons, drawn chunky to match the poster style. */
const P = { fill: "none", stroke: "currentColor", strokeWidth: 3.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const BackIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d="M15 4 L7 12 L15 20" {...P} />
  </svg>
);
export const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M6 6 L18 18 M18 6 L6 18" {...P} />
  </svg>
);
export const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M8 5 V19 M16 5 V19" {...P} strokeWidth={4} />
  </svg>
);
export const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
    <path d="M7 4.5 L19.5 12 L7 19.5 Z" fill="currentColor" stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
  </svg>
);
export const GearIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <circle cx="12" cy="12" r="3.5" {...P} />
    <path
      d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"
      {...P}
    />
  </svg>
);
export const QuestionIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M8.5 8.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3v.5" {...P} />
    <circle cx="12" cy="19" r="1.6" fill="currentColor" />
  </svg>
);
export const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M4 12.5 L9.5 18 L20 6" {...P} strokeWidth={4} />
  </svg>
);
export const SkipIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M5 5 L13 12 L5 19 M12 5 L20 12 L12 19" {...P} />
  </svg>
);
export const ShuffleIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M3 7h4c5 0 5 10 10 10h4M3 17h4c2 0 3-1.5 4-3.5M13 9.5c1-2 2-2.5 4-2.5h4M18 4l3 3-3 3M18 14l3 3-3 3" {...P} />
  </svg>
);

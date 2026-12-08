"use client";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { sfx } from "@/lib/feedback/audio";
import Fit from "./Fit";

type Tone = "primary" | "pink" | "orange" | "teal" | "lime" | "cream" | "rose" | "tealDeep";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: Tone;
  size?: "xl" | "lg" | "md" | "sm";
  bounce?: boolean;
  icon?: ReactNode;
  /** Skip the click sound (e.g. when the action plays its own). */
  silent?: boolean;
}

/** Chunky, slightly lopsided poster button with a hard offset shadow. */
export default function Button({
  tone = "primary",
  size = "lg",
  bounce = false,
  icon,
  silent = false,
  className = "",
  children,
  onClick,
  type = "button",
  ...rest
}: Props) {
  return (
    <button
      type={type}
      className={`btn btn--${tone} btn--${size} ${bounce ? "btn--bounce" : ""} ${className}`}
      onClick={(e) => {
        if (!silent) sfx.click();
        onClick?.(e);
      }}
      {...rest}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      <span className="btn-label">
        <Fit>{children}</Fit>
      </span>
    </button>
  );
}

/** Round icon-only button for back / close / pause. */
export function IconButton({
  label,
  children,
  className = "",
  onClick,
  tone = "cream",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; tone?: Tone }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`icon-btn btn--${tone} ${className}`}
      onClick={(e) => {
        sfx.click();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

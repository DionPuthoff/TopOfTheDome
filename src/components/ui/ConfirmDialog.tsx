"use client";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { Flower } from "@/components/decor/shapes";
import { color } from "@/lib/design/tokens";
import Button from "./Button";

/**
 * A groovy "are you sure?" card. The safe choice is the big striped
 * button and gets focus; the destructive one sits underneath.
 */
export default function ConfirmDialog({
  title,
  body,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  body: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const titleId = useId();
  const bodyId = useId();
  const safeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    safeRef.current?.querySelector("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      className="confirm-sheet"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="confirm-card" role="alertdialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={bodyId}>
        <Flower size={54} fill={color.pink} className="confirm-flower" />
        <h2 id={titleId} className="confirm-title">
          {title}
        </h2>
        <p id={bodyId} className="confirm-body">
          {body}
        </p>
        <div className="confirm-actions">
          <div ref={safeRef} className="confirm-safe">
            <Button tone="primary" size="lg" onClick={onCancel}>
              {cancelLabel}
            </Button>
          </div>
          <Button tone="pink" size="md" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

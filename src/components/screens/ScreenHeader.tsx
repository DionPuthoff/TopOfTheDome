"use client";
import type { ReactNode } from "react";
import { IconButton } from "@/components/ui/Button";
import { BackIcon } from "@/components/ui/Icons";

/** Back button + wobbly poster heading used by the menu screens. */
export default function ScreenHeader({ title, onBack, kicker }: { title: ReactNode; onBack?: () => void; kicker?: string }) {
  return (
    <header className="screen-header">
      {onBack ? (
        <IconButton label="Back" onClick={onBack} className="screen-back">
          <BackIcon />
        </IconButton>
      ) : (
        <span />
      )}
      <div className="screen-title-wrap">
        {kicker && <p className="screen-kicker">{kicker}</p>}
        <h1 className="screen-title">{title}</h1>
      </div>
      <span className="screen-header-spacer" />
    </header>
  );
}

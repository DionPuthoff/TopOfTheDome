"use client";
import { useEffect, useState } from "react";
import Backdrop from "@/components/decor/Backdrop";
import Logo from "@/components/decor/Logo";
import Button from "@/components/ui/Button";
import Fit from "@/components/ui/Fit";

export default function HomeScreen({
  onPlay,
  onHowTo,
  onSettings,
}: {
  onPlay: () => void;
  onHowTo: () => void;
  onSettings: () => void;
}) {
  // Inside the Par-Dee-On arcade the hub hides its own top bar, so offer the way back here.
  const [inArcade, setInArcade] = useState(false);
  useEffect(() => {
    try {
      setInArcade(window.self !== window.top);
    } catch {
      setInArcade(true); // a cross-origin parent can block the check: we are framed
    }
  }, []);

  return (
    <section className="screen home">
      <Backdrop variant="home" />
      <div className="home-inner">
        <p className="home-kicker">
          <Fit>Vol. 1 · Far-out party game</Fit>
        </p>
        <Logo />
        <p className="home-tagline">GET YOUR HEAD IN THE GAME.</p>
        <div className="home-actions">
          <Button tone="primary" size="xl" bounce onClick={onPlay}>
            PLAY
          </Button>
          <div className="home-row">
            <Button tone="pink" size="md" onClick={onHowTo}>
              HOW TO PLAY
            </Button>
            <Button tone="orange" size="md" onClick={onSettings}>
              SETTINGS
            </Button>
          </div>
          {inArcade && (
            <Button
              tone="cream"
              size="md"
              className="home-arcade"
              onClick={() => window.parent.postMessage({ type: "par-dee-on:exit" }, "*")}
            >
              ◀ BACK TO ARCADE
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

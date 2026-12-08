"use client";
import Backdrop from "@/components/decor/Backdrop";
import Logo from "@/components/decor/Logo";
import { Squiggle } from "@/components/decor/shapes";
import Button from "@/components/ui/Button";
import { GearIcon, PlayIcon, QuestionIcon } from "@/components/ui/Icons";
import { color } from "@/lib/design/tokens";

export default function HomeScreen({
  onPlay,
  onHowTo,
  onSettings,
}: {
  onPlay: () => void;
  onHowTo: () => void;
  onSettings: () => void;
}) {
  return (
    <section className="screen home">
      <Backdrop variant="home" checkerFloor />
      <div className="home-inner">
        <p className="home-kicker">
          <span>Vol. 1</span>
          <span className="dot" />
          <span>A party game for foreheads</span>
        </p>
        <div className="home-logo">
          <Logo className="logo" />
        </div>
        <div className="home-tagline">
          <span>GET YOUR HEAD</span>
          <span>IN THE GAME.</span>
        </div>
        <Squiggle width={150} stroke={color.mustard} className="home-squiggle" />
        <div className="home-actions">
          <Button tone="mustard" size="xl" bounce onClick={onPlay} icon={<PlayIcon />}>
            PLAY
          </Button>
          <div className="home-row">
            <Button tone="pink" size="md" onClick={onHowTo} icon={<QuestionIcon />}>
              HOW TO PLAY
            </Button>
            <Button tone="teal" size="md" onClick={onSettings} icon={<GearIcon />}>
              SETTINGS
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

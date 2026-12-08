"use client";
import Backdrop from "@/components/decor/Backdrop";
import PhoneHead from "@/components/decor/PhoneHead";
import Button from "@/components/ui/Button";
import { PlayIcon } from "@/components/ui/Icons";
import ScreenHeader from "./ScreenHeader";

export default function HowToScreen({ onBack, onPlay }: { onBack: () => void; onPlay: () => void }) {
  return (
    <section className="screen menu-screen">
      <Backdrop variant="teal" floaters={false} />
      <div className="menu-inner">
        <ScreenHeader title="How to Play" kicker="10 seconds, tops" onBack={onBack} />

        <ol className="steps">
          <li className="step step--1">
            <span className="step-num">1</span>
            <div className="step-body">
              <h2>Hold it high</h2>
              <p>Hold your phone against your forehead with the screen facing your friends.</p>
            </div>
            <PhoneHead mode="hold" size={120} className="step-art" />
          </li>

          <li className="step step--2">
            <span className="step-num">2</span>
            <div className="step-body">
              <h2>Get the clues</h2>
              <p>Your friends describe the word without saying it. You have to guess!</p>
            </div>
            <div className="step-art speech" aria-hidden="true">
              <span className="bubble bubble--a">It&apos;s yellow!</span>
              <span className="bubble bubble--b">Lives in a pineapple!</span>
              <span className="bubble bubble--c">Under the sea!!</span>
            </div>
          </li>

          <li className="step step--3">
            <span className="step-num">3</span>
            <div className="step-body">
              <h2>Tilt to score</h2>
              <p>
                Tilt <strong>down</strong> for CORRECT. Tilt <strong>up</strong> to SKIP.
              </p>
            </div>
            <div className="tilt-demos">
              <PhoneHead mode="down" size={112} label="DOWN = CORRECT" className="tilt-demo tilt-demo--down" />
              <PhoneHead mode="up" size={112} label="UP = SKIP" className="tilt-demo tilt-demo--up" />
            </div>
          </li>
        </ol>

        <p className="howto-note">
          No motion sensor? Tap buttons show up automatically, so anyone can play.
        </p>

        <div className="menu-footer">
          <Button tone="mustard" size="lg" bounce onClick={onPlay} icon={<PlayIcon />}>
            LET&apos;S PLAY
          </Button>
        </div>
      </div>
    </section>
  );
}

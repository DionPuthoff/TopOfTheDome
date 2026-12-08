"use client";
import { useEffect, useRef, useState } from "react";
import Backdrop from "@/components/decor/Backdrop";
import Button from "@/components/ui/Button";
import { Segmented, Toggle } from "@/components/ui/Controls";
import { sfx } from "@/lib/feedback/audio";
import { haptics } from "@/lib/feedback/haptics";
import type { GameSettings } from "@/lib/game/settings";
import { availabilityCopy, requestTiltAccess, type TiltAvailability } from "@/lib/sensors/orientationAccess";
import { SENSITIVITY_PRESETS, type Sensitivity, type TiltAction } from "@/lib/sensors/tiltDetector";
import { useTilt } from "@/lib/sensors/useTilt";
import ScreenHeader from "./ScreenHeader";

export default function SettingsScreen({
  settings,
  onChange,
  onBack,
}: {
  settings: GameSettings;
  onChange: (p: Partial<GameSettings>) => void;
  onBack: () => void;
}) {
  return (
    <section className="screen menu-screen">
      <Backdrop variant="pink" floaters={false} />
      <div className="menu-inner">
        <ScreenHeader title="Settings" kicker="Fiddle with the knobs" onBack={onBack} />
        <div className="panel">
          <Toggle label="Sound effects" checked={settings.sound} onChange={(v) => onChange({ sound: v })} />
          <Toggle
            label="Haptics"
            checked={settings.haptics}
            onChange={(v) => {
              onChange({ haptics: v });
              if (v) haptics.tap();
            }}
            hint={haptics.supported() ? undefined : "This browser can't vibrate (iPhones don't allow it)."}
          />
          <Segmented<Sensitivity>
            label="Tilt sensitivity"
            value={settings.sensitivity}
            onChange={(v) => onChange({ sensitivity: v })}
            options={[
              { value: "gentle", label: "Big nods" },
              { value: "normal", label: "Normal" },
              { value: "twitchy", label: "Twitchy" },
            ]}
            hint={`Triggers at about ${SENSITIVITY_PRESETS[settings.sensitivity].threshold}° from where you start.`}
          />
          <Toggle
            label="Always show tap buttons"
            checked={settings.tapButtons}
            onChange={(v) => onChange({ tapButtons: v })}
            hint="On-screen Correct / Skip buttons, even when tilt works."
          />
        </div>
        <TiltTester sensitivity={settings.sensitivity} />
      </div>
    </section>
  );
}

/** Live readout so players can check tilt on their own phone before a round. */
function TiltTester({ sensitivity }: { sensitivity: Sensitivity }) {
  const [state, setState] = useState<TiltAvailability | "idle" | "checking">("idle");
  const [delta, setDelta] = useState(0);
  const [last, setLast] = useState<TiltAction | null>(null);
  const config = SENSITIVITY_PRESETS[sensitivity];
  const live = state === "available";
  const calibrated = useRef(false);

  const { calibrate, pitch, detector } = useTilt({
    listening: live,
    armed: live,
    config,
    onAction: (a) => {
      setLast(a);
      if (a === "correct") {
        sfx.correct();
        haptics.correct();
      } else {
        sfx.skip();
        haptics.skip();
      }
    },
  });

  useEffect(() => {
    if (!live) return;
    calibrated.current = false;
    const id = window.setInterval(() => {
      if (pitch.current === null) return;
      if (!calibrated.current) {
        calibrate();
        calibrated.current = true;
      }
      setDelta(detector.current.delta(pitch.current));
    }, 50);
    return () => window.clearInterval(id);
  }, [live, calibrate, pitch, detector]);

  const pct = Math.max(-1, Math.min(1, delta / 60));
  const thrPct = config.threshold / 60;

  return (
    <div className="panel tester">
      <h2 className="tester-title">Tilt test drive</h2>
      {state === "idle" && (
        <>
          <p className="field-hint">Hold the phone upright on your forehead (or in front of you) and nod. We&apos;ll show what the game sees.</p>
          <Button
            tone="lavender"
            size="md"
            onClick={() => {
              setState("checking");
              void requestTiltAccess().then(setState);
            }}
          >
            TEST MY TILT
          </Button>
        </>
      )}
      {state === "checking" && <p className="field-hint">Waking up the sensor…</p>}
      {state !== "idle" && state !== "checking" && state !== "available" && (
        <div className="notice">
          <strong>{availabilityCopy[state].title}</strong>
          <p>{availabilityCopy[state].body}</p>
        </div>
      )}
      {live && (
        <>
          <div className="meter" aria-label={`Tilt ${Math.round(delta)} degrees`}>
            <span className="meter-zone meter-zone--skip" style={{ bottom: `${50 + thrPct * 50}%` }}>
              SKIP
            </span>
            <span className="meter-zone meter-zone--correct" style={{ top: `${50 + thrPct * 50}%` }}>
              CORRECT
            </span>
            <span className="meter-mid" />
            <span className="meter-dot" style={{ top: `${50 - pct * 50}%` }} />
          </div>
          <div className="tester-row">
            <span className="tester-deg">{Math.round(delta)}°</span>
            <span className={`tester-last ${last ? `is-${last}` : ""}`}>{last ? (last === "correct" ? "CORRECT!" : "SKIPPED!") : "Nod away"}</span>
            <Button
              tone="cream"
              size="sm"
              onClick={() => {
                calibrate();
                setLast(null);
              }}
            >
              RE-CENTER
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

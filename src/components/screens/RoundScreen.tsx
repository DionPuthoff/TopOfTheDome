"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Backdrop from "@/components/decor/Backdrop";
import Grain from "@/components/decor/Grain";
import Pattern from "@/components/decor/Pattern";
import PhoneHead from "@/components/decor/PhoneHead";
import { Star, Sunburst } from "@/components/decor/shapes";
import { CATEGORY_BY_ID } from "@/data/categories";
import Button, { IconButton } from "@/components/ui/Button";
import Fit from "@/components/ui/Fit";
import FitText from "@/components/ui/FitText";
import { CheckIcon, CloseIcon, PauseIcon, PlayIcon, SkipIcon } from "@/components/ui/Icons";
import Timer from "@/components/ui/Timer";
import { cardThemes, color, motion } from "@/lib/design/tokens";
import { sfx } from "@/lib/feedback/audio";
import { haptics } from "@/lib/feedback/haptics";
import type { Card } from "@/lib/game/deck";
import type { GameSettings } from "@/lib/game/settings";
import type { CardResult, RoundResult } from "@/lib/game/types";
import { useWakeLock } from "@/lib/hooks/useWakeLock";
import { availabilityCopy, type TiltAvailability } from "@/lib/sensors/orientationAccess";
import { SENSITIVITY_PRESETS, type TiltAction } from "@/lib/sensors/tiltDetector";
import { useTilt } from "@/lib/sensors/useTilt";

type Phase = "ready" | "countdown" | "play" | "paused" | "timesup";

/**
 * One round, start to finish: GET READY → 3-2-1 → cards → TIME'S UP.
 * Kept in one component so the tilt sensor stream (and its calibration)
 * carries straight from the countdown into gameplay.
 */
export default function RoundScreen({
  settings,
  tilt,
  team,
  drawCard,
  onFinish,
  onQuit,
}: {
  settings: GameSettings;
  tilt: TiltAvailability | "checking";
  team: number;
  drawCard: () => Card;
  onFinish: (r: RoundResult) => void;
  onQuit: () => void;
}) {
  const totalMs = settings.roundSeconds * 1000;
  const tiltOn = tilt === "available";
  const showTapButtons = !tiltOn || settings.tapButtons;

  const [phase, setPhase] = useState<Phase>("ready");
  const [count, setCount] = useState(3);
  const [card, setCard] = useState<Card | null>(null);
  const [cardNo, setCardNo] = useState(0);
  const [results, setResults] = useState<CardResult[]>([]);
  const [feedback, setFeedback] = useState<{ kind: TiltAction; key: number } | null>(null);
  const [remaining, setRemaining] = useState(totalMs);

  const remainingRef = useRef(totalMs);
  const endAt = useRef(0);
  const resultsRef = useRef<CardResult[]>([]);
  const cardRef = useRef<Card | null>(null);
  const feedbackTimer = useRef<number | null>(null);
  const lastBeep = useRef(99);
  const phaseRef = useRef<Phase>("ready");
  phaseRef.current = phase;

  useWakeLock(phase !== "timesup");

  // ---------- tilt ----------
  const handleActionRef = useRef<(a: TiltAction) => void>(() => undefined);
  const { calibrate, isSteadyUpright } = useTilt({
    listening: tiltOn && phase !== "timesup",
    armed: tiltOn && phase === "play" && !feedback,
    config: SENSITIVITY_PRESETS[settings.sensitivity],
    onAction: (a) => handleActionRef.current(a),
  });

  // ---------- countdown ----------
  const startCountdown = useCallback(() => {
    if (phaseRef.current === "countdown") return;
    sfx.unlock();
    setCount(3);
    setPhase("countdown");
  }, []);

  useEffect(() => {
    if (phase !== "countdown") return;
    if (count === 0) {
      calibrate();
      sfx.go();
      haptics.go();
      if (!cardRef.current) {
        const first = drawCard();
        cardRef.current = first;
        setCard(first);
        setCardNo(1);
      }
      endAt.current = performance.now() + remainingRef.current;
      setPhase("play");
      return;
    }
    sfx.countdown();
    haptics.countdown();
    const id = window.setTimeout(() => setCount((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, count, calibrate, drawCard]);

  // Auto-start when the phone is raised to the forehead and held still.
  useEffect(() => {
    if (phase !== "ready" || !tiltOn) return;
    let steadySince = 0;
    const id = window.setInterval(() => {
      if (isSteadyUpright(22, 8)) {
        if (!steadySince) steadySince = performance.now();
        else if (performance.now() - steadySince > 900) startCountdown();
      } else steadySince = 0;
    }, 120);
    return () => window.clearInterval(id);
  }, [phase, tiltOn, isSteadyUpright, startCountdown]);

  // ---------- timer ----------
  const endRound = useCallback(() => {
    if (phaseRef.current === "timesup") return;
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    setFeedback(null);
    setPhase("timesup");
    sfx.timeUp();
    haptics.timeUp();
    window.setTimeout(() => {
      onFinish({ team, results: resultsRef.current, lastCard: cardRef.current });
    }, 1500);
  }, [onFinish, team]);

  useEffect(() => {
    if (phase !== "play") return;
    const id = window.setInterval(() => {
      const left = Math.max(0, endAt.current - performance.now());
      remainingRef.current = left;
      setRemaining(left);
      const secs = Math.ceil(left / 1000);
      if (secs <= 5 && secs > 0 && secs !== lastBeep.current) {
        lastBeep.current = secs;
        sfx.warn();
        haptics.warn();
      }
      if (left <= 0) endRound();
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, endRound]);

  const pause = useCallback(() => {
    if (phaseRef.current !== "play") return;
    remainingRef.current = Math.max(0, endAt.current - performance.now());
    setPhase("paused");
  }, []);

  // Pause if the app is backgrounded (phone call, notification tap…).
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") pause();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, [pause]);

  // ---------- correct / skip ----------
  const handleAction = useCallback(
    (a: TiltAction) => {
      if (phaseRef.current !== "play" || feedbackTimer.current || !cardRef.current) return;
      const entry: CardResult = { card: cardRef.current, outcome: a === "correct" ? "correct" : "skip" };
      resultsRef.current = [...resultsRef.current, entry];
      setResults(resultsRef.current);
      if (a === "correct") {
        sfx.correct();
        haptics.correct();
      } else {
        sfx.skip();
        haptics.skip();
      }
      // Swap in the next card right away, underneath the opaque overlay, so
      // when the overlay fades it reveals the new word, never the old one.
      const next = drawCard();
      cardRef.current = next;
      setCard(next);
      setCardNo((n) => n + 1);
      setFeedback({ kind: a, key: Date.now() });
      feedbackTimer.current = window.setTimeout(() => {
        feedbackTimer.current = null;
        setFeedback(null);
      }, motion.feedbackMs);
    },
    [drawCard],
  );
  handleActionRef.current = handleAction;

  useEffect(() => () => {
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
  }, []);

  // Keyboard controls for laptops and testing: ↓ correct, ↑ skip, P pause.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phaseRef.current === "play") {
        if (e.key === "ArrowDown") handleActionRef.current("correct");
        else if (e.key === "ArrowUp") handleActionRef.current("skip");
        else if (e.key === "p" || e.key === "Escape") pause();
      } else if (phaseRef.current === "ready" && (e.key === "Enter" || e.key === " ")) {
        startCountdown();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pause, startCountdown]);

  // ---------- render ----------
  const correctCount = results.filter((r) => r.outcome === "correct").length;
  const theme = cardThemes[(cardNo * 3) % cardThemes.length];
  const category = card ? CATEGORY_BY_ID[card.categoryId] : null;

  if (phase === "ready") {
    return (
      <ReadyView
        team={team}
        teams={settings.teams}
        tilt={tilt}
        onStart={startCountdown}
        onBack={onQuit}
      />
    );
  }

  if (phase === "countdown") {
    return (
      <section className="screen countdown" aria-live="assertive">
        <Backdrop variant="pink" floaters={false} />
        <div className="countdown-ring">
          <Sunburst size="100%" fill={color.mustard} rays={20} className="countdown-rays" />
        </div>
        {count > 0 && (
          <div key={count} className="countdown-num">
            {count}
          </div>
        )}
        <p className="countdown-hint">{remainingRef.current < totalMs ? "Back on your dome!" : "Phone on your forehead!"}</p>
      </section>
    );
  }

  const cardStyle = {
    "--card-bg": theme.bg,
    "--card-text": theme.text,
    "--card-shadow": theme.shadow,
  } as CSSProperties;

  return (
    <section className={`screen play ${showTapButtons ? "has-taps" : ""}`} style={cardStyle} onContextMenu={(e) => e.preventDefault()}>
      <div key={card?.id ?? "none"} className="play-card">
        <Pattern kind={theme.pattern} ink={theme.ink} bg={theme.bg} strength={0.22} />
        <Grain opacity={0.18} />
      </div>

      <header className="play-hud">
        <IconButton label="Pause" onClick={pause} className="hud-btn">
          <PauseIcon />
        </IconButton>
        {category && <span className="hud-cat">{category.name}</span>}
        <Timer remainingMs={remaining} totalMs={totalMs} />
      </header>

      <div className="play-word-wrap">
        {card && <FitText key={card.id} text={card.word} className="play-word" max={260} />}
      </div>

      <footer className="play-foot">
        <span className="score-pill" aria-label={`${correctCount} correct`}>
          <Star size={22} fill={color.mustard} />
          <span>{correctCount}</span>
        </span>
      </footer>

      {showTapButtons && phase === "play" && (
        <div className="tap-controls">
          <button type="button" className="tap tap--skip" onClick={() => handleAction("skip")}>
            <SkipIcon /> <Fit>SKIP</Fit>
          </button>
          <button type="button" className="tap tap--correct" onClick={() => handleAction("correct")}>
            <CheckIcon /> <Fit>CORRECT</Fit>
          </button>
        </div>
      )}

      {feedback && (
        <div key={feedback.key} className={`flash flash--${feedback.kind}`} role="status">
          <div className="flash-rays">
            <Sunburst size="100%" fill={color.cream} rays={24} />
          </div>
          <span className="flash-text">
            <Fit slack={0.9}>{feedback.kind === "correct" ? "CORRECT!" : "SKIPPED!"}</Fit>
          </span>
        </div>
      )}

      {phase === "paused" && (
        <div className="pause-sheet" role="dialog" aria-label="Paused">
          <div className="pause-card">
            <h2>PAUSED</h2>
            <p>
              {Math.ceil(remainingRef.current / 1000)}s left · {correctCount} correct
            </p>
            <Button
              tone="primary"
              size="lg"
              icon={<PlayIcon />}
              onClick={() => {
                setCount(3);
                setPhase("countdown");
              }}
            >
              RESUME
            </Button>
            <Button tone="cream" size="md" icon={<CloseIcon />} onClick={onQuit}>
              QUIT ROUND
            </Button>
          </div>
        </div>
      )}

      {phase === "timesup" && (
        <div className="timesup" role="status">
          <span className="timesup-text">TIME&apos;S UP!</span>
        </div>
      )}
    </section>
  );
}

function ReadyView({
  team,
  teams,
  tilt,
  onStart,
  onBack,
}: {
  team: number;
  teams: number;
  tilt: TiltAvailability | "checking";
  onStart: () => void;
  onBack: () => void;
}) {
  return (
    <section className="screen ready">
      <Backdrop variant="teal" />
      <div className="ready-inner">
        <div className="ready-top">
          <IconButton label="Back to setup" onClick={onBack}>
            <CloseIcon />
          </IconButton>
          {teams > 1 && (
            <span className="team-chip">
              <Fit>TEAM {team + 1}, YOU&apos;RE UP</Fit>
            </span>
          )}
        </div>

        <div className="ready-cols">
        <div className="ready-col ready-col--art">
        <h1 className="ready-title">
          <Fit slack={0.88}>
            <span>GET</span> <span>READY!</span>
          </Fit>
        </h1>
        <PhoneHead mode="hold" size={200} className="ready-art" />
        </div>
        <div className="ready-col ready-col--go">
        <p className="ready-lede">Hold your phone against your forehead with the screen facing your friends.</p>
        <p className="ready-shout">Your friends explain. You guess!</p>

        <div className="ready-status">
          {tilt === "checking" && <span className="chip">Waking up the tilt sensor…</span>}
          {tilt === "available" && (
            <span className="chip chip--good">Tilt is on · raise it to your forehead and hold still to start</span>
          )}
          {tilt !== "checking" && tilt !== "available" && (
            <div className="notice">
              <strong>{availabilityCopy[tilt].title}</strong>
              <p className="notice-long">{availabilityCopy[tilt].body}</p>
              <p className="notice-short">{availabilityCopy[tilt].short}</p>
            </div>
          )}
        </div>

        <Button tone="primary" size="xl" bounce onClick={onStart} icon={<PlayIcon />}>
          {tilt === "available" ? "START NOW" : "START"}
        </Button>
        </div>
        </div>
      </div>
    </section>
  );
}

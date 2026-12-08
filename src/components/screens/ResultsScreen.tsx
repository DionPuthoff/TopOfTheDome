"use client";
import { useEffect, useState } from "react";
import Backdrop from "@/components/decor/Backdrop";
import Confetti from "@/components/decor/Confetti";
import { Smiley } from "@/components/decor/shapes";
import Button from "@/components/ui/Button";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Fit from "@/components/ui/Fit";
import { PlayIcon } from "@/components/ui/Icons";
import { sfx } from "@/lib/feedback/audio";
import { tally, type RoundResult } from "@/lib/game/types";

function verdict(n: number): string {
  if (n === 0) return "Cosmic dry spell";
  if (n <= 3) return "Warming up the lava lamp";
  if (n <= 7) return "Groovy, baby!";
  if (n <= 11) return "Far out!";
  if (n <= 15) return "Totally cosmic!";
  return "TOP OF THE DOME!";
}

export default function ResultsScreen({
  round,
  scores,
  teams,
  onPlayAgain,
  onHome,
}: {
  round: RoundResult;
  scores: number[];
  teams: number;
  onPlayAgain: () => void;
  onHome: () => void;
}) {
  const { correct, skipped } = tally(round);
  const nextTeam = (round.team + 1) % teams;
  const leader = scores.length > 1 ? Math.max(...scores) : 0;
  const [confirmHome, setConfirmHome] = useState(false);

  useEffect(() => {
    sfx.celebrate();
  }, []);

  return (
    <section className="screen menu-screen results">
      <Backdrop variant="tealDeep" />
      <Confetti />
      <div className="menu-inner results-inner">
        <div className="results-main">
        <div className="results-col results-col--score">
        <h1 className="results-title" aria-label="Time's up!">
          <Fit slack={0.9}>TIME&apos;S UP!</Fit>
        </h1>
        {teams > 1 && <p className="results-team">Team {round.team + 1}</p>}

        {/* The headline: points front and centre, correct / skipped flanking it */}
        <div className="score-row">
          <div className="stat stat--correct">
            <span className="stat-num">{correct}</span>
            <span className="stat-label">Correct</span>
          </div>
          <div className="score-badge" aria-label={`${correct} ${correct === 1 ? "point" : "points"}`}>
            <Smiley size={52} className="score-badge-smiley" />
            <span className="score-badge-num">{correct}</span>
            <span className="score-badge-label">{correct === 1 ? "point" : "points"}</span>
          </div>
          <div className="stat stat--skip">
            <span className="stat-num">{skipped}</span>
            <span className="stat-label">Skipped</span>
          </div>
        </div>
        <p className="results-verdict">{verdict(correct)}</p>
        </div>

        <div className="results-col results-col--next">

        {teams > 1 && (
          <div className="scoreboard">
            <h2>Scoreboard</h2>
            <ol>
              {scores.map((s, i) => (
                <li key={i} className={`${s === leader && s > 0 ? "is-leader" : ""} ${i === round.team ? "is-current" : ""}`}>
                  <span>Team {i + 1}</span>
                  <strong>{s}</strong>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="results-actions">
          <Button tone="primary" size="xl" bounce onClick={onPlayAgain} icon={<PlayIcon />}>
            {teams > 1 ? `TEAM ${nextTeam + 1}, GO!` : "PLAY AGAIN"}
          </Button>
          <Button tone="cream" size="md" onClick={() => setConfirmHome(true)}>
            RETURN HOME
          </Button>
        </div>
        </div>
        </div>

        {round.results.length > 0 && (
          <div className="word-log">
            <h2>The tape</h2>
            <ul>
              {round.results.map((r, i) => (
                <li key={`${r.card.id}-${i}`} className={`word-chip word-chip--${r.outcome}`}>
                  <span aria-hidden="true">{r.outcome === "correct" ? "✓" : "↷"}</span> {r.card.word}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {confirmHome && (
        <ConfirmDialog
          title="End this game?"
          body={
            teams > 1
              ? "The scoreboard will be wiped and you'll head back to the main screen."
              : "This round's score will be cleared and you'll head back to the main screen."
          }
          cancelLabel="KEEP PLAYING"
          confirmLabel="END GAME"
          onCancel={() => setConfirmHome(false)}
          onConfirm={onHome}
        />
      )}
    </section>
  );
}

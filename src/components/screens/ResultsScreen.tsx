"use client";
import { useEffect } from "react";
import Backdrop from "@/components/decor/Backdrop";
import Confetti from "@/components/decor/Confetti";
import { Smiley, Squiggle } from "@/components/decor/shapes";
import Button from "@/components/ui/Button";
import { PlayIcon } from "@/components/ui/Icons";
import { color } from "@/lib/design/tokens";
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

  useEffect(() => {
    sfx.celebrate();
  }, []);

  return (
    <section className="screen menu-screen results">
      <Backdrop variant="tealDeep" />
      <Confetti />
      <div className="menu-inner">
        <h1 className="results-title" aria-label="Time's up!">
          <span>TIME&apos;S</span>
          <span>UP!</span>
        </h1>
        {teams > 1 && <p className="results-team">Team {round.team + 1}</p>}

        <div className="score-badge">
          <Smiley size={70} className="score-badge-smiley" />
          <span className="score-badge-num">{correct}</span>
          <span className="score-badge-label">{correct === 1 ? "point" : "points"}</span>
        </div>
        <p className="results-verdict">{verdict(correct)}</p>
        <Squiggle width={120} stroke={color.mustard} className="results-squiggle" />

        <div className="stat-row">
          <div className="stat stat--correct">
            <span className="stat-num">{correct}</span>
            <span className="stat-label">Correct</span>
          </div>
          <div className="stat stat--skip">
            <span className="stat-num">{skipped}</span>
            <span className="stat-label">Skipped</span>
          </div>
        </div>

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

        <div className="menu-footer menu-footer--stack">
          <Button tone="primary" size="xl" bounce onClick={onPlayAgain} icon={<PlayIcon />}>
            {teams > 1 ? `TEAM ${nextTeam + 1}, GO!` : "PLAY AGAIN"}
          </Button>
          <Button tone="cream" size="md" onClick={onHome}>
            RETURN HOME
          </Button>
        </div>
      </div>
    </section>
  );
}

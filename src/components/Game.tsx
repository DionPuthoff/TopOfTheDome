"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORIES, CATEGORY_BY_ID } from "@/data/categories";
import { sfx } from "@/lib/feedback/audio";
import { haptics } from "@/lib/feedback/haptics";
import { buildDeck, type Card } from "@/lib/game/deck";
import { DEFAULT_SETTINGS, loadSeen, loadSettings, rememberSeen, saveSettings, type GameSettings } from "@/lib/game/settings";
import { tally, type RoundResult } from "@/lib/game/types";
import { requestTiltAccess, type TiltAvailability } from "@/lib/sensors/orientationAccess";
import HomeScreen from "./screens/HomeScreen";
import HowToScreen from "./screens/HowToScreen";
import SettingsScreen from "./screens/SettingsScreen";
import CategoryScreen from "./screens/CategoryScreen";
import SetupScreen from "./screens/SetupScreen";
import RoundScreen from "./screens/RoundScreen";
import ResultsScreen from "./screens/ResultsScreen";

type View = "home" | "howto" | "settings" | "categories" | "setup" | "round" | "results";

/** Top-level screen router and game session state. */
export default function Game() {
  const [view, setView] = useState<View>("home");
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [tilt, setTilt] = useState<TiltAvailability | "checking">("checking");
  const [team, setTeam] = useState(0);
  const [scores, setScores] = useState<number[]>([0]);
  const [lastRound, setLastRound] = useState<RoundResult | null>(null);
  const [roundId, setRoundId] = useState(0);

  const deck = useRef<Card[]>([]);
  const deckPos = useRef(0);

  // Load saved preferences once on the client.
  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  useEffect(() => {
    sfx.setEnabled(settings.sound);
    haptics.setEnabled(settings.haptics);
  }, [settings.sound, settings.haptics]);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    setSettings((s) => {
      const next = { ...s, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);

  // Inside the Par-Dee-On arcade, tell the hub when a game is being played (from
  // START GAME until the results), so it hides its top bar only then.
  useEffect(() => {
    if (window.parent === window) return;
    window.parent.postMessage({ type: "par-dee-on:playing", playing: view === "round" }, "*");
  }, [view]);

  const go = useCallback((v: View) => {
    setView(v);
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  }, []);

  const rebuildDeck = useCallback((s: GameSettings) => {
    const cats = s.selectedCategories.map((id) => CATEGORY_BY_ID[id]).filter(Boolean);
    deck.current = buildDeck(cats.length ? cats : CATEGORIES, s.difficulty, loadSeen());
    deckPos.current = 0;
  }, []);

  const drawCard = useCallback((): Card => {
    if (deckPos.current >= deck.current.length) rebuildDeck(settings);
    const card = deck.current[deckPos.current % Math.max(1, deck.current.length)];
    deckPos.current += 1;
    return card;
  }, [rebuildDeck, settings]);

  /** Must run inside the click handler so iOS will show the motion prompt. */
  const askForTilt = useCallback(() => {
    setTilt("checking");
    void requestTiltAccess().then(setTilt);
  }, []);

  const startNewGame = useCallback(() => {
    askForTilt();
    sfx.unlock();
    rebuildDeck(settings);
    setTeam(0);
    setScores(Array.from({ length: settings.teams }, () => 0));
    setRoundId((n) => n + 1);
    go("round");
  }, [askForTilt, rebuildDeck, settings, go]);

  const playAgain = useCallback(() => {
    askForTilt();
    sfx.unlock();
    if (settings.teams > 1) {
      setTeam((t) => (t + 1) % settings.teams);
    } else {
      setScores([0]);
    }
    setRoundId((n) => n + 1);
    go("round");
  }, [askForTilt, settings.teams, go]);

  const finishRound = useCallback(
    (r: RoundResult) => {
      rememberSeen([...r.results.map((x) => x.card.id), ...(r.lastCard ? [r.lastCard.id] : [])]);
      const { correct } = tally(r);
      setScores((s) => {
        const next = s.length === settings.teams ? s.slice() : Array.from({ length: settings.teams }, (_, i) => s[i] ?? 0);
        next[r.team] = (next[r.team] ?? 0) + correct;
        return next;
      });
      setLastRound(r);
      go("results");
    },
    [go, settings.teams],
  );

  return (
    <main className="app">
      <div key={view === "round" ? `round-${roundId}` : view} className="view view-enter">
        {view === "home" && <HomeScreen onPlay={() => go("categories")} onHowTo={() => go("howto")} onSettings={() => go("settings")} />}
        {view === "howto" && <HowToScreen onBack={() => go("home")} onPlay={() => go("categories")} />}
        {view === "settings" && <SettingsScreen settings={settings} onChange={updateSettings} onBack={() => go("home")} />}
        {view === "categories" && (
          <CategoryScreen
            selected={settings.selectedCategories}
            difficulty={settings.difficulty}
            onChange={(ids) => updateSettings({ selectedCategories: ids })}
            onBack={() => go("home")}
            onNext={() => go("setup")}
          />
        )}
        {view === "setup" && (
          <SetupScreen settings={settings} onChange={updateSettings} onBack={() => go("categories")} onStart={startNewGame} />
        )}
        {view === "round" && (
          <RoundScreen
            settings={settings}
            tilt={tilt}
            team={team}
            drawCard={drawCard}
            onFinish={finishRound}
            onQuit={() => go("setup")}
          />
        )}
        {view === "results" && lastRound && (
          <ResultsScreen
            round={lastRound}
            scores={scores}
            teams={settings.teams}
            onPlayAgain={playAgain}
            onHome={() => {
              setScores([0]);
              go("home");
            }}
          />
        )}
      </div>
    </main>
  );
}

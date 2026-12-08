"use client";
import Backdrop from "@/components/decor/Backdrop";
import { CATEGORY_BY_ID } from "@/data/categories";
import Button from "@/components/ui/Button";
import { Segmented, Toggle } from "@/components/ui/Controls";
import { PlayIcon } from "@/components/ui/Icons";
import { haptics } from "@/lib/feedback/haptics";
import type { DifficultySetting, GameSettings, RoundSeconds } from "@/lib/game/settings";
import ScreenHeader from "./ScreenHeader";

export default function SetupScreen({
  settings,
  onChange,
  onBack,
  onStart,
}: {
  settings: GameSettings;
  onChange: (p: Partial<GameSettings>) => void;
  onBack: () => void;
  onStart: () => void;
}) {
  const names = settings.selectedCategories.map((id) => CATEGORY_BY_ID[id]?.name).filter(Boolean);
  return (
    <section className="screen menu-screen">
      <Backdrop variant="orange" floaters={false} />
      <div className="menu-inner">
        <ScreenHeader title="Game Setup" kicker="Tune the vibe" onBack={onBack} />

        <div className="panel">
          <p className="panel-selected">
            <span className="panel-selected-label">Playing:</span> {names.length === 12 ? "Random Mix (everything!)" : names.join(" · ")}
          </p>

          <Segmented<RoundSeconds>
            label="Round length"
            value={settings.roundSeconds}
            onChange={(v) => onChange({ roundSeconds: v })}
            options={[
              { value: 30, label: "30s" },
              { value: 60, label: "60s" },
              { value: 90, label: "90s" },
              { value: 120, label: "120s" },
            ]}
          />

          <Segmented<number>
            label="Teams"
            value={settings.teams}
            onChange={(v) => onChange({ teams: v })}
            options={[
              { value: 1, label: "Just play" },
              { value: 2, label: "2" },
              { value: 3, label: "3" },
              { value: 4, label: "4" },
            ]}
            hint={settings.teams > 1 ? "Teams take turns. We keep the score." : undefined}
          />

          <Segmented<DifficultySetting>
            label="Difficulty"
            value={settings.difficulty}
            onChange={(v) => onChange({ difficulty: v })}
            options={[
              { value: "easy", label: "Easy" },
              { value: "medium", label: "Medium" },
              { value: "hard", label: "Hard" },
              { value: "mixed", label: "Mixed" },
            ]}
          />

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
        </div>

        <div className="menu-footer">
          <Button tone="mustard" size="xl" bounce onClick={onStart} icon={<PlayIcon />} disabled={names.length === 0}>
            START GAME
          </Button>
        </div>
      </div>
    </section>
  );
}

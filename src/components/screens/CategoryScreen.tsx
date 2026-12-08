"use client";
import Backdrop from "@/components/decor/Backdrop";
import { CATEGORIES } from "@/data/categories";
import Button from "@/components/ui/Button";
import CategoryCard from "@/components/ui/CategoryCard";
import { ShuffleIcon } from "@/components/ui/Icons";
import { sfx } from "@/lib/feedback/audio";
import { haptics } from "@/lib/feedback/haptics";
import { countWords } from "@/lib/game/deck";
import type { DifficultySetting } from "@/lib/game/settings";
import ScreenHeader from "./ScreenHeader";

export default function CategoryScreen({
  selected,
  difficulty,
  onChange,
  onBack,
  onNext,
}: {
  selected: string[];
  difficulty: DifficultySetting;
  onChange: (ids: string[]) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const valid = selected.filter((id) => CATEGORIES.some((c) => c.id === id));
  const allOn = valid.length === CATEGORIES.length;
  const chosen = CATEGORIES.filter((c) => valid.includes(c.id));
  const cardCount = countWords(chosen, difficulty);

  const toggle = (id: string) => {
    const on = valid.includes(id);
    (on ? sfx.deselect : sfx.select)();
    haptics.tap();
    onChange(on ? valid.filter((x) => x !== id) : [...valid, id]);
  };

  const randomMix = () => {
    sfx.select();
    haptics.tap();
    onChange(allOn ? [] : CATEGORIES.map((c) => c.id));
  };

  return (
    <section className="screen menu-screen">
      <Backdrop variant="tealDeep" floaters={false} />
      <div className="menu-inner menu-inner--wide">
        <ScreenHeader title="Pick your Records" kicker="Choose one or a stack" onBack={onBack} />

        <button type="button" className={`mix-card ${allOn ? "is-selected" : ""}`} onClick={randomMix} aria-pressed={allOn}>
          <span className="mix-icon">
            <ShuffleIcon />
          </span>
          <span className="mix-text">
            <span className="mix-title">Random Mix</span>
            <span className="mix-sub">{allOn ? "Every category is in. Tap to clear." : "All 12 categories, shuffled together"}</span>
          </span>
          <span className="mix-check" aria-hidden="true">
            {allOn ? "ON" : "+"}
          </span>
        </button>

        <div className="sleeve-grid">
          {CATEGORIES.map((c, i) => (
            <CategoryCard key={c.id} category={c} index={i} selected={valid.includes(c.id)} onToggle={() => toggle(c.id)} />
          ))}
        </div>
      </div>

      <div className="sticky-cta">
        <div className="sticky-cta-info">
          {valid.length === 0 ? (
            <span>Tap a sleeve to add it</span>
          ) : (
            <span>
              <strong>{valid.length}</strong> {valid.length === 1 ? "category" : "categories"} · <strong>{cardCount}</strong> cards
            </span>
          )}
        </div>
        <Button tone="primary" size="lg" onClick={onNext} disabled={valid.length === 0}>
          NEXT
        </Button>
      </div>
    </section>
  );
}

"use client";
import type { CSSProperties } from "react";
import type { CategoryDef } from "@/data/types";
import Pattern from "@/components/decor/Pattern";
import CategoryIllo from "@/components/decor/CategoryIllo";

/**
 * A category as a vintage record sleeve. Selecting it slides the record
 * out of the sleeve and slaps an "IN!" sticker on the corner.
 */
export default function CategoryCard({
  category,
  selected,
  index,
  onToggle,
}: {
  category: CategoryDef;
  selected: boolean;
  index: number;
  onToggle: () => void;
}) {
  const { sleeve } = category;
  const count = category.words.easy.length + category.words.medium.length + category.words.hard.length;
  const style = {
    "--sleeve-bg": sleeve.bg,
    "--sleeve-text": sleeve.text,
    "--tilt": `${(index % 3) - 1}deg`,
    animationDelay: `${index * 45}ms`,
  } as CSSProperties;

  return (
    <button
      type="button"
      className={`sleeve ${selected ? "is-selected" : ""}`}
      style={style}
      onClick={onToggle}
      aria-pressed={selected}
      aria-label={`${category.name}, ${count} cards${selected ? ", selected" : ""}`}
    >
      <span className="sleeve-record" aria-hidden="true">
        <span className="sleeve-record-label" style={{ background: sleeve.text }} />
      </span>
      <span className="sleeve-face">
        <Pattern kind={sleeve.pattern} ink={sleeve.ink} bg={sleeve.bg} strength={0.32} />
        <span className="sleeve-illo">
          <CategoryIllo kind={category.illo} size={64} />
        </span>
        <span className="sleeve-name">{category.name}</span>
        <span className="sleeve-blurb">{category.blurb}</span>
        <span className="sleeve-count" aria-hidden="true">
          <span className="sleeve-count-num">{count}</span>
          <span className="sleeve-count-label">cards</span>
        </span>
      </span>
      <span className="sleeve-sticker" aria-hidden="true">
        IN!
      </span>
    </button>
  );
}

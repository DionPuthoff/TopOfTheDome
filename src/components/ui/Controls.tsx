"use client";
import { sfx } from "@/lib/feedback/audio";

/** A row of chunky pill options — only one can be picked. */
export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
  hint,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  hint?: string;
}) {
  return (
    <fieldset className="field">
      <legend className="field-label">{label}</legend>
      <div className="segmented" role="radiogroup" aria-label={label}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <button
              key={String(o.value)}
              type="button"
              role="radio"
              aria-checked={on}
              className={`seg ${on ? "is-on" : ""}`}
              onClick={() => {
                sfx.select();
                onChange(o.value);
              }}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      {hint && <p className="field-hint">{hint}</p>}
    </fieldset>
  );
}

/** A groovy on/off switch. */
export function Toggle({
  label,
  checked,
  onChange,
  hint,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  hint?: string;
}) {
  return (
    <div className="field field--row">
      <div>
        <span className="field-label">{label}</span>
        {hint && <p className="field-hint">{hint}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`toggle ${checked ? "is-on" : ""}`}
        onClick={() => {
          (checked ? sfx.deselect : sfx.select)();
          onChange(!checked);
        }}
      >
        <span className="toggle-knob" />
        <span className="toggle-text">{checked ? "ON" : "OFF"}</span>
      </button>
    </div>
  );
}

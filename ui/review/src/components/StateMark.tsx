import type { FieldState } from "../types";
import type { Translations } from "../i18n/translations";

interface StateMarkProps {
  state: FieldState;
  t: Translations;
  animateDraw?: boolean;
}

export function StateMark({ state, t, animateDraw = false }: StateMarkProps) {
  const label = t.stateA11y[state];

  if (state === "confirmed" || state === "corrected") {
    return (
      <span className="margin-mark" role="img" aria-label={label} title={label}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            className={`check-path ${animateDraw ? "animate-draw" : ""}`}
            d="M3 8.5L6.5 12L13 4.5"
            stroke="var(--color-ink)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  if (state === "problem") {
    // Full-height Red pen bracket is drawn on the row's inline-start edge; keep accessible name here
    return <span className="margin-mark" role="img" aria-label={label} title={label} />;
  }

  // Suggested: open circle in Graphite
  return (
    <span className="margin-mark" role="img" aria-label={label} title={label}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <circle cx="7" cy="7" r="4.5" stroke="var(--color-graphite)" strokeWidth="1.5" />
      </svg>
    </span>
  );
}

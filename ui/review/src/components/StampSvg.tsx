import type { DecisionMeta, Locale } from "../types";
import type { Translations } from "../i18n/translations";

interface StampSvgProps {
  meta: DecisionMeta;
  locale: Locale;
  t: Translations;
}

export function StampSvg({ meta, locale, t }: StampSvgProps) {
  const isApproved = meta.decision === "approved";
  const color = isApproved ? "var(--color-paper-ink)" : "var(--color-paper-red)";
  const label = isApproved ? t.stamp.approved : t.stamp.rejected;
  const isRtl = locale === "ar";

  return (
    <div
      className="paper-stamp"
      data-rtl-stamp={isRtl ? "true" : "false"}
      role="status"
      aria-label={`${label} — ${meta.initials} ${meta.date}`}
    >
      <svg width="168" height="72" viewBox="0 0 168 72" fill="none">
        <defs>
          <filter id="stamp-ink-rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" />
          </filter>
        </defs>
        <g filter="url(#stamp-ink-rough)">
          <rect
            x="4"
            y="4"
            width="160"
            height="64"
            rx="6"
            ry="6"
            stroke={color}
            strokeWidth="2.5"
            fill="rgba(255, 255, 255, 0.85)"
          />
          <rect
            x="8"
            y="8"
            width="152"
            height="56"
            rx="3.5"
            ry="3.5"
            stroke={color}
            strokeWidth="1"
            strokeDasharray="4 2"
          />
          <text
            x="84"
            y="34"
            textAnchor="middle"
            fill={color}
            fontFamily="var(--font-sans)"
            fontSize={isRtl ? "17" : "15"}
            fontWeight="600"
          >
            {label}
          </text>
          <text
            x="84"
            y="53"
            textAnchor="middle"
            fill={color}
            fontFamily="var(--font-mono)"
            fontSize="11"
          >
            {`${meta.initials}  ${meta.date}`}
          </text>
        </g>
      </svg>
    </div>
  );
}

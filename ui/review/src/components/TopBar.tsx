import type { Locale, Theme } from "../types";
import type { Translations } from "../i18n/translations";

interface TopBarProps {
  locale: Locale;
  theme: Theme;
  t: Translations;
  onChangeLocale: (locale: Locale) => void;
  onToggleTheme: () => void;
  onGoHome: () => void;
}

const LOCALES: Locale[] = ["fr", "en", "ar"];

export function TopBar({
  locale,
  theme,
  t,
  onChangeLocale,
  onToggleTheme,
  onGoHome,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-start">
        <button type="button" className="brand-mark" onClick={onGoHome}>
          {t.appName}
        </button>
      </div>
      <div className="topbar-end">
        <nav className="lang-switch" aria-label={t.languageLabel}>
          {LOCALES.map((code) => (
            <button
              key={code}
              type="button"
              className="lang-btn"
              aria-pressed={locale === code}
              onClick={() => onChangeLocale(code)}
            >
              {code}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="btn btn-quiet"
          aria-pressed={theme === "dark"}
          aria-label={theme === "light" ? t.themeToDark : t.themeToLight}
          onClick={onToggleTheme}
        >
          {theme === "light" ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M12.8 10.2A5.5 5.5 0 0 1 5.8 3.2a5.5 5.5 0 1 0 7 7Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          )}
          <span>{theme === "light" ? t.themeToDark : t.themeToLight}</span>
        </button>
      </div>
    </header>
  );
}

import { useEffect, useRef, useState } from "react";
import { INITIAL_INVOICES } from "./data/invoices";
import { translations } from "./i18n/translations";
import type { InvoiceDocument, Locale, QueueFilter, Theme } from "./types";
import { TopBar } from "./components/TopBar";
import { QueueScreen } from "./screens/QueueScreen";
import { WorkspaceScreen } from "./screens/WorkspaceScreen";

function readInitialParams(): {
  locale: Locale;
  theme: Theme;
  filter: QueueFilter;
  search: string;
  docId: string | null;
  queueState: "ready" | "loading" | "error";
  emptyQueue: boolean;
} {
  const params = new URLSearchParams(window.location.search);
  const langParam = params.get("lang");
  const locale: Locale = langParam === "fr" || langParam === "ar" ? langParam : "en";
  const themeParam = params.get("theme");
  const theme: Theme = themeParam === "dark" ? "dark" : "light";
  const filterParam = params.get("filter");
  const filter: QueueFilter =
    filterParam === "problems" || filterParam === "low_confidence" || filterParam === "duplicates"
      ? filterParam
      : "all";
  const search = params.get("q") ?? "";
  const docId = params.get("doc");
  const stateParam = params.get("state");
  const queueState = stateParam === "loading" || stateParam === "error" ? stateParam : "ready";
  const emptyQueue = stateParam === "empty";

  return { locale, theme, filter, search, docId, queueState, emptyQueue };
}

interface ToastState {
  docId: string;
  invoiceNumber: string;
  decision: "approved" | "rejected";
}

export function App() {
  const initial = readInitialParams();
  const [locale, setLocale] = useState<Locale>(initial.locale);
  const [theme, setTheme] = useState<Theme>(initial.theme);
  const [filter, setFilter] = useState<QueueFilter>(initial.filter);
  const [search, setSearch] = useState<string>(initial.search);
  const [activeDocId, setActiveDocId] = useState<string | null>(initial.docId);
  const [queueViewState, setQueueViewState] = useState<"ready" | "loading" | "error">(
    initial.queueState
  );
  const [documents, setDocuments] = useState<InvoiceDocument[]>(() =>
    initial.emptyQueue ? [] : INITIAL_INVOICES
  );
  const [toast, setToast] = useState<ToastState | null>(null);

  const advanceTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = translations[locale];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === "ar" ? "rtl" : "ltr";
    html.setAttribute("data-theme", theme);
  }, [locale, theme]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (filter === "all") params.delete("filter");
    else params.set("filter", filter);

    if (!search.trim()) params.delete("q");
    else params.set("q", search);

    if (locale === "en") params.delete("lang");
    else params.set("lang", locale);

    if (theme === "light") params.delete("theme");
    else params.set("theme", theme);

    if (!activeDocId) params.delete("doc");
    else params.set("doc", activeDocId);

    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    window.history.replaceState(null, "", nextUrl);
  }, [filter, search, locale, theme, activeDocId]);

  const waitingDocs = documents.filter((d) => d.status === "waiting");
  const activeDoc = activeDocId
    ? documents.find((d) => d.id === activeDocId) ?? null
    : null;

  const handleStartReviewing = () => {
    const first = waitingDocs[0];
    if (first) setActiveDocId(first.id);
  };

  const handleUpdateDocument = (
    docId: string,
    updater: (doc: InvoiceDocument) => InvoiceDocument
  ) => {
    setDocuments((prev) => prev.map((d) => (d.id === docId ? updater(d) : d)));
  };

  const handleDecideDocument = (
    docId: string,
    decision: "approved" | "rejected",
    reason?: string
  ) => {
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);

    const today = new Date().toISOString().slice(0, 10);
    const decidedDoc = documents.find((d) => d.id === docId);

    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status: decision,
              decisionMeta: {
                decision,
                initials: "MK",
                date: today,
                reason,
              },
            }
          : d
      )
    );

    if (decidedDoc) {
      setToast({
        docId,
        invoiceNumber: decidedDoc.invoiceNumber,
        decision,
      });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 5000);
    }

    // Hold briefly so the reviewer sees the rubber stamp land, then advance
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    advanceTimerRef.current = window.setTimeout(
      () => {
        setDocuments((current) => {
          const remaining = current.filter((d) => d.status === "waiting" && d.id !== docId);
          setActiveDocId(remaining[0]?.id ?? null);
          return current;
        });
      },
      reduced ? 150 : 650
    );
  };

  const handleUndoDecision = () => {
    if (!toast) return;
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);

    const { docId } = toast;
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId ? { ...d, status: "waiting", decisionMeta: undefined } : d
      )
    );
    setActiveDocId(docId);
    setToast(null);
  };

  const waitingPosition = activeDoc
    ? Math.max(1, waitingDocs.findIndex((d) => d.id === activeDoc.id) + 1)
    : 1;

  return (
    <>
      {activeDoc ? (
        <WorkspaceScreen
          document={activeDoc}
          positionIndex={waitingPosition}
          totalCount={Math.max(waitingDocs.length, 1)}
          locale={locale}
          theme={theme}
          t={t}
          onBackToQueue={() => setActiveDocId(null)}
          onChangeLocale={setLocale}
          onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
          onUpdateDocument={(updater) => handleUpdateDocument(activeDoc.id, updater)}
          onDecideDocument={handleDecideDocument}
        />
      ) : (
        <>
          <TopBar
            locale={locale}
            theme={theme}
            t={t}
            onChangeLocale={setLocale}
            onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
            onGoHome={() => setActiveDocId(null)}
          />

          <QueueScreen
            documents={documents}
            filter={filter}
            search={search}
            viewState={queueViewState}
            t={t}
            onChangeFilter={setFilter}
            onChangeSearch={setSearch}
            onOpenDocument={(docId) => setActiveDocId(docId)}
            onStartReviewing={handleStartReviewing}
            onRetryLoad={() => setQueueViewState("ready")}
          />
        </>
      )}

      {toast && (
        <div className="undo-toast" role="status" aria-live="polite">
          <span>
            {toast.decision === "approved"
              ? t.toast.approved(toast.invoiceNumber)
              : t.toast.rejected(toast.invoiceNumber)}
          </span>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={handleUndoDecision}
          >
            {t.actions.undo}
          </button>
        </div>
      )}
    </>
  );
}

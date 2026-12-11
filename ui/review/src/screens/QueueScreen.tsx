import { useEffect, useRef, useState } from "react";
import type { InvoiceDocument, QueueFilter } from "../types";
import type { Translations } from "../i18n/translations";
import { FieldStrip } from "../components/FieldStrip";

interface QueueScreenProps {
  documents: InvoiceDocument[];
  filter: QueueFilter;
  search: string;
  viewState: "ready" | "loading" | "error";
  t: Translations;
  onChangeFilter: (filter: QueueFilter) => void;
  onChangeSearch: (search: string) => void;
  onOpenDocument: (docId: string) => void;
  onStartReviewing: () => void;
  onRetryLoad: () => void;
}

export function QueueScreen({
  documents,
  filter,
  search,
  viewState,
  t,
  onChangeFilter,
  onChangeSearch,
  onOpenDocument,
  onStartReviewing,
  onRetryLoad,
}: QueueScreenProps) {
  const waitingDocs = documents.filter((d) => d.status === "waiting");
  const problemDocs = waitingDocs.filter((d) => d.fields.some((f) => f.state === "problem"));
  const lowConfDocs = waitingDocs.filter((d) => d.lowConfidence);
  const dupDocs = waitingDocs.filter((d) => Boolean(d.possibleDuplicateOf));

  const query = search.trim().toLowerCase();
  const filteredDocs = waitingDocs.filter((doc) => {
    if (filter === "problems" && !doc.fields.some((f) => f.state === "problem")) return false;
    if (filter === "low_confidence" && !doc.lowConfidence) return false;
    if (filter === "duplicates" && !doc.possibleDuplicateOf) return false;
    if (!query) return true;
    return (
      doc.supplierName.toLowerCase().includes(query) ||
      doc.invoiceNumber.toLowerCase().includes(query) ||
      doc.filename.toLowerCase().includes(query)
    );
  });

  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    setFocusedIndex(0);
  }, [filter, search]);

  const filterItems: Array<{ id: QueueFilter; label: string; count: number }> = [
    { id: "all", label: t.filters.all, count: waitingDocs.length },
    { id: "problems", label: t.filters.problems, count: problemDocs.length },
    { id: "low_confidence", label: t.filters.low_confidence, count: lowConfDocs.length },
    { id: "duplicates", label: t.filters.duplicates, count: dupDocs.length },
  ];

  const handleListKeyDown = (e: React.KeyboardEvent, idx: number, docId: string) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(filteredDocs.length - 1, idx + 1);
      setFocusedIndex(next);
      rowRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = Math.max(0, idx - 1);
      setFocusedIndex(prev);
      rowRefs.current[prev]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpenDocument(docId);
    }
  };

  return (
    <main className="queue-page">
      <section className="queue-sheet" aria-labelledby="queue-heading">
        <div className="queue-header">
          <div className="queue-title-row">
            <h1 id="queue-heading" className="page-title">
              {t.deskTitle}
            </h1>
          </div>

          <div className="queue-summary-row">
            <p className="queue-summary-text prose-limit">
              {t.queueSummary(waitingDocs.length, problemDocs.length)}
            </p>
            {waitingDocs.length > 0 && viewState === "ready" && (
              <button type="button" className="btn btn-primary" onClick={onStartReviewing}>
                {t.startReviewing}
              </button>
            )}
          </div>

          <div className="queue-controls">
            <div className="filter-bar" role="group" aria-label={t.filters.all}>
              {filterItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="filter-btn"
                  aria-pressed={filter === item.id}
                  onClick={() => onChangeFilter(item.id)}
                >
                  <span>{item.label}</span>
                  <span className="filter-count">{item.count}</span>
                </button>
              ))}
            </div>

            <label className="sr-only" htmlFor="queue-search">
              {t.searchPlaceholder}
            </label>
            <input
              id="queue-search"
              type="search"
              className="search-input"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => onChangeSearch(e.target.value)}
            />
          </div>
        </div>

        {viewState === "loading" && (
          <ul className="queue-list" aria-busy="true" aria-label={t.deskTitle}>
            {[0, 1, 2, 3].map((row) => (
              <li key={row} className="queue-row" style={{ cursor: "default" }}>
                <div className="thumb-paper" aria-hidden="true" />
                <div className="queue-row-main" style={{ gap: "8px" }}>
                  <div className="skeleton-bar" style={{ width: "44%" }} />
                  <div className="skeleton-bar" style={{ width: "26%" }} />
                </div>
                <div className="skeleton-bar" style={{ width: "80px" }} />
                <div className="skeleton-bar" style={{ width: "96px" }} />
              </li>
            ))}
          </ul>
        )}

        {viewState === "error" && (
          <div className="queue-state-box" role="alert">
            <p className="queue-state-text prose-limit">{t.queueErrorTitle}</p>
            <button type="button" className="btn btn-secondary" onClick={onRetryLoad}>
              {t.queueErrorAction}
            </button>
          </div>
        )}

        {viewState === "ready" && waitingDocs.length === 0 && (
          <div className="queue-state-box">
            <p className="queue-state-text prose-limit">{t.queueEmpty}</p>
          </div>
        )}

        {viewState === "ready" && waitingDocs.length > 0 && filteredDocs.length === 0 && (
          <div className="queue-state-box">
            <p className="queue-state-text prose-limit">{t.queueFilteredEmpty}</p>
          </div>
        )}

        {viewState === "ready" && filteredDocs.length > 0 && (
          <ul className="queue-list">
            {filteredDocs.map((doc, idx) => {
              const problems = doc.fields
                .filter((f) => f.state === "problem" && f.problem)
                .map((f) => t.formatProblem(f.problem!));

              return (
                <li
                  key={doc.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className="queue-row"
                  tabIndex={idx === focusedIndex ? 0 : -1}
                  onClick={() => onOpenDocument(doc.id)}
                  onKeyDown={(e) => handleListKeyDown(e, idx, doc.id)}
                >
                  <div className="thumb-paper" aria-hidden="true">
                    <span className="thumb-line accent" />
                    <span className="thumb-line" />
                    <span className="thumb-line short" />
                    <span className="thumb-line" />
                    <span className="thumb-line short" />
                  </div>

                  <div className="queue-row-main">
                    <span className="queue-supplier">{doc.supplierName}</span>
                    <span className="queue-inv-num">
                      <bdi dir="ltr">{doc.invoiceNumber}</bdi>
                    </span>
                    {problems.map((reason, pIdx) => (
                      <span key={pIdx} className="queue-problem-msg prose-limit">
                        {reason}
                      </span>
                    ))}
                  </div>

                  <div className="queue-row-strip">
                    <FieldStrip fields={doc.fields} t={t} />
                  </div>

                  <div className="queue-row-amount-col">
                    <span className="queue-amount">
                      <bdi dir="ltr">
                        {doc.total} {doc.currency}
                      </bdi>
                    </span>
                    <span className="queue-time">{t.relativeTime(doc.receivedMinutesAgo)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}

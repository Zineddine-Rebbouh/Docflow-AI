import { useRef, useState } from "react";
import type { InvoiceDocument, Locale } from "../types";
import type { Translations } from "../i18n/translations";
import { StampSvg } from "./StampSvg";

interface DocumentCanvasProps {
  document: InvoiceDocument;
  currentPage: number;
  selectedFieldId: string | null;
  showEveryRead: boolean;
  zoom: number;
  rotation: number;
  locale: Locale;
  t: Translations;
  onSelectField: (fieldId: string) => void;
  onChangePage: (page: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFit: () => void;
  onRotate: () => void;
  onToggleShowEveryRead: () => void;
}

export function DocumentCanvas({
  document: doc,
  currentPage,
  selectedFieldId,
  showEveryRead,
  zoom,
  rotation,
  locale,
  t,
  onSelectField,
  onChangePage,
  onZoomIn,
  onZoomOut,
  onFit,
  onRotate,
  onToggleShowEveryRead,
}: DocumentCanvasProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [panning, setPanning] = useState(false);
  const panOrigin = useRef<{ x: number; y: number; scrollLeft: number; scrollTop: number } | null>(
    null
  );

  const pageData = doc.pages.find((p) => p.pageNumber === currentPage) ?? doc.pages[0];
  const selectedField = doc.fields.find((f) => f.id === selectedFieldId);
  const problemFieldsOnPage = doc.fields.filter(
    (f) => f.state === "problem" && f.bbox && f.bbox.page === currentPage
  );
  const allReadFieldsOnPage = doc.fields.filter(
    (f) => f.bbox && f.bbox.page === currentPage
  );

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const el = viewportRef.current;
    if (!el) return;
    setPanning(true);
    panOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: el.scrollLeft,
      scrollTop: el.scrollTop,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panning || !panOrigin.current || !viewportRef.current) return;
    viewportRef.current.scrollLeft = panOrigin.current.scrollLeft - (e.clientX - panOrigin.current.x);
    viewportRef.current.scrollTop = panOrigin.current.scrollTop - (e.clientY - panOrigin.current.y);
  };

  const stopPanning = () => {
    setPanning(false);
    panOrigin.current = null;
  };

  const sweepDir = doc.docLanguage === "ar" ? "rtl" : "ltr";

  return (
    <>
      <div
        ref={viewportRef}
        className={`desk-viewport ${panning ? "panning" : ""}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopPanning}
        onMouseLeave={stopPanning}
      >
        <div
          className="paper-frame"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
          }}
        >
          <article
            className="paper-sheet"
            aria-label={`${doc.filename} — ${t.actions.pageOf(currentPage, doc.pageCount)}`}
          >
            {pageData && (
              <>
                <header
                  className="paper-doc-header"
                  style={{ textAlign: doc.docLanguage === "ar" ? "right" : "left" }}
                >
                  <h2 className="paper-doc-title">{pageData.headerTitle}</h2>
                  <p className="paper-doc-subtitle">{pageData.headerSubtitle}</p>
                </header>

                {pageData.lines.map((line, i) => {
                  const isClickable = Boolean(line.fieldId);
                  return (
                    <button
                      key={`${pageData.pageNumber}-${i}`}
                      type="button"
                      className="paper-line-hit"
                      data-size={line.size ?? "sm"}
                      data-bold={line.bold ? "true" : "false"}
                      data-mono={line.mono ? "true" : "false"}
                      tabIndex={isClickable ? 0 : -1}
                      aria-label={
                        line.fieldId
                          ? `${t.fieldLabels[line.fieldId] ?? line.fieldId}: ${line.text}`
                          : line.text
                      }
                      style={{
                        left: `${line.x * 100}%`,
                        top: `${line.y * 100}%`,
                        width: `${line.w * 100}%`,
                        height: `${line.h * 100}%`,
                        justifyContent:
                          line.align === "right"
                            ? "flex-end"
                            : line.align === "center"
                            ? "center"
                            : "flex-start",
                        cursor: isClickable ? "pointer" : "default",
                        direction: doc.docLanguage === "ar" && !line.mono ? "rtl" : "ltr",
                      }}
                      onClick={() => {
                        if (line.fieldId) onSelectField(line.fieldId);
                      }}
                    >
                      {line.text}
                    </button>
                  );
                })}
              </>
            )}

            {/* Show every read: faint Graphite underlines */}
            {showEveryRead &&
              allReadFieldsOnPage.map((field) => {
                const box = field.bbox!;
                return (
                  <div
                    key={`read-${field.id}`}
                    className="paper-every-read"
                    aria-hidden="true"
                    style={{
                      left: `${box.x * 100}%`,
                      top: `${box.y * 100}%`,
                      width: `${box.w * 100}%`,
                      height: `${box.h * 100}%`,
                    }}
                  />
                );
              })}

            {/* Problem regions: Red pen brackets on the page */}
            {problemFieldsOnPage.map((field) => {
              const box = field.bbox!;
              const label = `${t.fieldLabels[field.key] ?? field.key}: ${t.stateA11y.problem}`;
              return (
                <div
                  key={`prob-${field.id}`}
                  className="paper-problem-bracket"
                  role="img"
                  aria-label={label}
                  style={{
                    left: `${Math.max(0.02, box.x - 0.015) * 100}%`,
                    top: `${(box.y - 0.004) * 100}%`,
                    width: `8px`,
                    height: `${(box.h + 0.008) * 100}%`,
                  }}
                />
              );
            })}

            {/* Highlighter swipe for currently selected field */}
            {selectedField &&
              selectedField.bbox &&
              selectedField.bbox.page === currentPage && (
                <div
                  key={`hl-${doc.id}-${selectedField.id}-${currentPage}`}
                  className="paper-highlight"
                  data-sweep={sweepDir}
                  role="img"
                  aria-label={`${t.fieldLabels[selectedField.key] ?? selectedField.key}: ${t.stateA11y[selectedField.state]}`}
                  style={{
                    left: `${selectedField.bbox.x * 100}%`,
                    top: `${(selectedField.bbox.y - 0.003) * 100}%`,
                    width: `${selectedField.bbox.w * 100}%`,
                    height: `${(selectedField.bbox.h + 0.006) * 100}%`,
                  }}
                />
              )}

            {/* Stamp when approved or rejected */}
            {doc.decisionMeta && (
              <StampSvg meta={doc.decisionMeta} locale={locale} t={t} />
            )}
          </article>
        </div>
      </div>

      <div className="desk-controls">
        <div className="desk-controls-group">
          <button
            type="button"
            className="btn"
            aria-label={t.actions.zoomOut}
            onClick={onZoomOut}
            disabled={zoom <= 0.6}
          >
            -
          </button>
          <span className="num" style={{ minWidth: "44px", textAlign: "center" }}>
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className="btn"
            aria-label={t.actions.zoomIn}
            onClick={onZoomIn}
            disabled={zoom >= 1.8}
          >
            +
          </button>
          <button type="button" className="btn" onClick={onFit}>
            {t.actions.fit}
          </button>
          <button type="button" className="btn" onClick={onRotate}>
            {t.actions.rotate}
          </button>
        </div>

        <div className="desk-controls-group">
          <button
            type="button"
            className="btn"
            aria-label={t.actions.prevPage}
            onClick={() => onChangePage(Math.max(1, currentPage - 1))}
            disabled={currentPage <= 1}
          >
            &lt;
          </button>
          <span className="num">{t.actions.pageOf(currentPage, doc.pageCount)}</span>
          <button
            type="button"
            className="btn"
            aria-label={t.actions.nextPage}
            onClick={() => onChangePage(Math.min(doc.pageCount, currentPage + 1))}
            disabled={currentPage >= doc.pageCount}
          >
            &gt;
          </button>
        </div>

        <div className="desk-controls-group">
          <button
            type="button"
            className="btn"
            aria-pressed={showEveryRead}
            onClick={onToggleShowEveryRead}
          >
            {t.actions.showEveryRead}
          </button>
        </div>
      </div>
    </>
  );
}

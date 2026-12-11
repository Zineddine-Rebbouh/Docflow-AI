import { useEffect, useRef, useState } from "react";
import type { InvoiceDocument, InvoiceField, Locale, Theme } from "../types";
import type { Translations } from "../i18n/translations";
import { FieldStrip } from "../components/FieldStrip";
import { DocumentCanvas } from "../components/DocumentCanvas";
import { WorksheetPane } from "../components/WorksheetPane";
import { ReasonDialog } from "../components/ReasonDialog";

interface WorkspaceScreenProps {
  document: InvoiceDocument;
  positionIndex: number;
  totalCount: number;
  locale: Locale;
  theme: Theme;
  t: Translations;
  onBackToQueue: () => void;
  onChangeLocale: (locale: Locale) => void;
  onToggleTheme: () => void;
  onUpdateDocument: (updater: (doc: InvoiceDocument) => InvoiceDocument) => void;
  onDecideDocument: (
    docId: string,
    decision: "approved" | "rejected",
    reason?: string
  ) => void;
}

const LOCALES: Locale[] = ["fr", "en", "ar"];

export function WorkspaceScreen({
  document: doc,
  positionIndex,
  totalCount,
  locale,
  theme,
  t,
  onBackToQueue,
  onChangeLocale,
  onToggleTheme,
  onUpdateDocument,
  onDecideDocument,
}: WorkspaceScreenProps) {
  const firstProblem = doc.fields.find((f) => f.state === "problem");
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(
    firstProblem?.id ?? doc.fields[0]?.id ?? null
  );
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<string>("");
  const [recentlyConfirmedIds, setRecentlyConfirmedIds] = useState<Set<string>>(new Set());

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [showEveryRead, setShowEveryRead] = useState<boolean>(false);

  const [splitPercent, setSplitPercent] = useState<number>(56);
  const [mobileTab, setMobileTab] = useState<"document" | "fields">("document");

  const [dialogMode, setDialogMode] = useState<"reject" | "approve_anyway" | null>(null);
  const [dialogReason, setDialogReason] = useState<string>("");
  const [dialogError, setDialogError] = useState<string | null>(null);

  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const draggingSplitRef = useRef<boolean>(false);
  const fieldRowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Reset per-document view state when switching documents
  useEffect(() => {
    const initialProblem = doc.fields.find((f) => f.state === "problem");
    const target = initialProblem ?? doc.fields[0] ?? null;
    setSelectedFieldId(target?.id ?? null);
    setEditingFieldId(null);
    setEditDraft("");
    setCurrentPage(target?.bbox?.page ?? 1);
    setZoom(1);
    setRotation(0);
    setDialogMode(null);
    setDialogReason("");
    setDialogError(null);
  }, [doc.id]);

  const markConfirmedAnimated = (ids: string[]) => {
    setRecentlyConfirmedIds(new Set(ids));
    window.setTimeout(() => {
      setRecentlyConfirmedIds(new Set());
    }, 260);
  };

  const handleSelectField = (fieldId: string) => {
    setSelectedFieldId(fieldId);
    const field = doc.fields.find((f) => f.id === fieldId);
    if (field?.bbox?.page && field.bbox.page !== currentPage) {
      setCurrentPage(field.bbox.page);
    }
  };

  const handleConfirmField = (fieldId: string) => {
    onUpdateDocument((prev) => ({
      ...prev,
      fields: prev.fields.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          state: f.originalValue ? "corrected" : "confirmed",
          problem: undefined,
        };
      }),
    }));
    markConfirmedAnimated([fieldId]);
  };

  const handleConfirmAllClean = () => {
    const cleanIds = doc.fields
      .filter((f) => f.state === "suggested")
      .map((f) => f.id);
    if (cleanIds.length === 0) return;

    onUpdateDocument((prev) => ({
      ...prev,
      fields: prev.fields.map((f) =>
        f.state === "suggested" ? { ...f, state: "confirmed" } : f
      ),
    }));
    markConfirmedAnimated(cleanIds);
  };

  const handleStartEdit = (field: InvoiceField) => {
    setEditingFieldId(field.id);
    setEditDraft(field.value);
    setSelectedFieldId(field.id);
  };

  const handleSaveEdit = (fieldId: string) => {
    const trimmed = editDraft.trim();
    if (!trimmed) {
      setEditingFieldId(null);
      return;
    }

    onUpdateDocument((prev) => {
      const updatedFields = prev.fields.map((f) => {
        if (f.id !== fieldId) return f;
        const original = f.originalValue ?? f.value;
        const changed = trimmed !== original;
        return {
          ...f,
          value: trimmed,
          originalValue: changed ? original : f.originalValue,
          state: changed ? ("corrected" as const) : ("confirmed" as const),
          problem: undefined,
        };
      });

      // Re-evaluate totals arithmetic if subtotal/tax/total was edited
      const subStr = updatedFields.find((f) => f.id === "subtotal")?.value ?? prev.subtotal;
      const taxStr = updatedFields.find((f) => f.id === "tax_amount")?.value ?? prev.taxAmount;
      const totStr = updatedFields.find((f) => f.id === "total")?.value ?? prev.total;

      const parseNum = (s: string) => {
        const n = Number.parseFloat(s.replace(/,/g, "").replace(/\s+/g, ""));
        return Number.isFinite(n) ? n : 0;
      };
      const subN = parseNum(subStr);
      const taxN = parseNum(taxStr);
      const totN = parseNum(totStr);
      const mismatch = Math.abs(subN + taxN - totN) > 0.01;

      const reconciledFields = updatedFields.map((f) => {
        if (f.id !== "total") return f;
        if (!mismatch && f.problem?.code === "totals_mismatch") {
          return { ...f, state: "confirmed" as const, problem: undefined };
        }
        return f;
      });

      return { ...prev, fields: reconciledFields };
    });

    setEditingFieldId(null);
    markConfirmedAnimated([fieldId]);
  };

  // Keyboard shortcuts: Y confirm field, Shift+Y confirm all clean, E edit, Arrows navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (dialogMode) return;
      const activeTag = (document.activeElement?.tagName ?? "").toLowerCase();
      if (activeTag === "input" || activeTag === "textarea") return;

      if (e.key === "Y" && e.shiftKey) {
        e.preventDefault();
        handleConfirmAllClean();
        return;
      }

      if ((e.key === "y" || e.key === "Y") && !e.shiftKey) {
        if (selectedFieldId) {
          e.preventDefault();
          handleConfirmField(selectedFieldId);
        }
        return;
      }

      if (e.key === "e" || e.key === "E") {
        const current = doc.fields.find((f) => f.id === selectedFieldId);
        if (current) {
          e.preventDefault();
          handleStartEdit(current);
        }
        return;
      }

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (doc.fields.length === 0) return;
        e.preventDefault();
        const ordered = [
          ...doc.fields.filter((f) => f.state === "problem"),
          ...doc.fields.filter((f) => f.state !== "problem"),
        ];
        const idx = ordered.findIndex((f) => f.id === selectedFieldId);
        const delta = e.key === "ArrowDown" ? 1 : -1;
        const nextIdx =
          idx === -1
            ? 0
            : Math.max(0, Math.min(ordered.length - 1, idx + delta));
        const nextField = ordered[nextIdx];
        if (nextField) {
          handleSelectField(nextField.id);
          fieldRowRefs.current[nextField.id]?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Draggable split divider handlers
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!draggingSplitRef.current || !splitContainerRef.current) return;
      const rect = splitContainerRef.current.getBoundingClientRect();
      const rawPct =
        locale === "ar"
          ? ((rect.right - e.clientX) / rect.width) * 100
          : ((e.clientX - rect.left) / rect.width) * 100;
      setSplitPercent(Math.max(32, Math.min(72, Math.round(rawPct))));
    };
    const onMouseUp = () => {
      draggingSplitRef.current = false;
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [locale]);

  const unresolvedProblems = doc.fields.filter((f) => f.state === "problem");
  const hasProblems = unresolvedProblems.length > 0;

  const submitDialog = () => {
    const reason = dialogReason.trim();
    if (!reason) {
      setDialogError(t.dialogs.reasonRequired);
      return;
    }
    if (dialogMode === "reject") {
      onDecideDocument(doc.id, "rejected", reason);
    } else if (dialogMode === "approve_anyway") {
      onDecideDocument(doc.id, "approved", reason);
    }
    setDialogMode(null);
    setDialogReason("");
    setDialogError(null);
  };

  return (
    <div className="workspace-shell">
      <header className="workspace-topbar">
        <div className="workspace-topbar-left">
          <button type="button" className="btn btn-quiet" onClick={onBackToQueue}>
            {t.queueNav}
          </button>
          <span className="workspace-filename">
            <bdi dir="ltr">{doc.filename}</bdi>
          </span>
          <span className="workspace-counter">
            {t.positionOf(positionIndex, totalCount)}
          </span>
          <FieldStrip
            fields={doc.fields}
            t={t}
            onSelectField={(fieldId) => {
              handleSelectField(fieldId);
              fieldRowRefs.current[fieldId]?.scrollIntoView({ block: "center" });
            }}
          />
        </div>

        <div className="workspace-topbar-right">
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
            onClick={onToggleTheme}
          >
            {theme === "light" ? t.themeToDark : t.themeToLight}
          </button>

          <button
            type="button"
            className="btn btn-danger-text"
            onClick={() => {
              setDialogMode("reject");
              setDialogReason("");
              setDialogError(null);
            }}
          >
            {t.actions.reject}
          </button>

          {hasProblems && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setDialogMode("approve_anyway");
                setDialogReason("");
                setDialogError(null);
              }}
            >
              {t.actions.approveAnyway}
            </button>
          )}

          <button
            type="button"
            className="btn btn-primary"
            disabled={hasProblems}
            title={hasProblems ? t.approveBlockedReason : undefined}
            aria-describedby={hasProblems ? "approve-blocked-reason" : undefined}
            onClick={() => onDecideDocument(doc.id, "approved")}
          >
            {t.actions.approveInvoice}
          </button>
        </div>
      </header>

      {hasProblems && (
        <div
          id="approve-blocked-reason"
          style={{
            padding: "4px var(--space-4)",
            background: "var(--color-sheet)",
            borderBottom: "1px solid var(--color-border)",
            fontSize: "var(--text-xs)",
            color: "var(--color-red)",
          }}
        >
          {t.approveBlockedReason}
        </div>
      )}

      {/* Mobile tabs (<1024px) */}
      <div className="mobile-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === "document"}
          className="filter-btn"
          aria-pressed={mobileTab === "document"}
          onClick={() => setMobileTab("document")}
        >
          {t.tabs.document}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === "fields"}
          className="filter-btn"
          aria-pressed={mobileTab === "fields"}
          onClick={() => setMobileTab("fields")}
        >
          {t.tabs.fields}
        </button>
      </div>

      <div ref={splitContainerRef} className="workspace-split">
        <section
          className="desk-pane"
          style={{ width: `${splitPercent}%` }}
          data-hidden-mobile={mobileTab !== "document" ? "true" : "false"}
          aria-label={t.tabs.document}
        >
          <DocumentCanvas
            document={doc}
            currentPage={currentPage}
            selectedFieldId={selectedFieldId}
            showEveryRead={showEveryRead}
            zoom={zoom}
            rotation={rotation}
            locale={locale}
            t={t}
            onSelectField={(fieldId) => {
              handleSelectField(fieldId);
              setMobileTab("fields");
              window.setTimeout(() => {
                fieldRowRefs.current[fieldId]?.scrollIntoView({ block: "center" });
              }, 20);
            }}
            onChangePage={setCurrentPage}
            onZoomIn={() => setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))))}
            onZoomOut={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
            onFit={() => {
              setZoom(1);
              setRotation(0);
            }}
            onRotate={() => setRotation((r) => (r + 90) % 360)}
            onToggleShowEveryRead={() => setShowEveryRead((v) => !v)}
          />
        </section>

        <div
          className="desk-divider"
          role="separator"
          aria-orientation="vertical"
          aria-valuenow={splitPercent}
          aria-valuemin={32}
          aria-valuemax={72}
          tabIndex={0}
          onMouseDown={() => {
            draggingSplitRef.current = true;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              setSplitPercent((p) => Math.max(32, p - 2));
            } else if (e.key === "ArrowRight") {
              setSplitPercent((p) => Math.min(72, p + 2));
            }
          }}
        />

        <section
          className="worksheet-pane"
          data-hidden-mobile={mobileTab !== "fields" ? "true" : "false"}
          aria-label={t.tabs.fields}
        >
          <WorksheetPane
            document={doc}
            selectedFieldId={selectedFieldId}
            editingFieldId={editingFieldId}
            editDraft={editDraft}
            recentlyConfirmedIds={recentlyConfirmedIds}
            t={t}
            fieldRowRefs={fieldRowRefs}
            onSelectField={handleSelectField}
            onConfirmField={handleConfirmField}
            onConfirmAllClean={handleConfirmAllClean}
            onStartEdit={handleStartEdit}
            onChangeDraft={setEditDraft}
            onSaveEdit={handleSaveEdit}
            onCancelEdit={() => setEditingFieldId(null)}
          />
        </section>
      </div>

      <ReasonDialog
        open={dialogMode === "reject"}
        title={t.dialogs.rejectTitle}
        prompt={t.dialogs.rejectPrompt}
        placeholder={t.dialogs.rejectPlaceholder}
        confirmLabel={t.dialogs.rejectConfirm}
        confirmTone="danger"
        reason={dialogReason}
        error={dialogError}
        t={t}
        onChangeReason={(val) => {
          setDialogReason(val);
          if (dialogError) setDialogError(null);
        }}
        onCancel={() => setDialogMode(null)}
        onConfirm={submitDialog}
      />

      <ReasonDialog
        open={dialogMode === "approve_anyway"}
        title={t.dialogs.approveAnywayTitle}
        prompt={t.dialogs.approveAnywayPrompt}
        placeholder={t.dialogs.approveAnywayPlaceholder}
        confirmLabel={t.dialogs.approveAnywayConfirm}
        confirmTone="primary"
        reason={dialogReason}
        error={dialogError}
        t={t}
        onChangeReason={(val) => {
          setDialogReason(val);
          if (dialogError) setDialogError(null);
        }}
        onCancel={() => setDialogMode(null)}
        onConfirm={submitDialog}
      />
    </div>
  );
}

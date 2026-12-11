import { useState } from "react";
import type { FieldSection, InvoiceDocument, InvoiceField } from "../types";
import type { Translations } from "../i18n/translations";
import { StateMark } from "./StateMark";

interface WorksheetPaneProps {
  document: InvoiceDocument;
  selectedFieldId: string | null;
  editingFieldId: string | null;
  editDraft: string;
  recentlyConfirmedIds: Set<string>;
  t: Translations;
  fieldRowRefs: React.MutableRefObject<Record<string, HTMLDivElement | null>>;
  onSelectField: (fieldId: string) => void;
  onConfirmField: (fieldId: string) => void;
  onConfirmAllClean: () => void;
  onStartEdit: (field: InvoiceField) => void;
  onChangeDraft: (val: string) => void;
  onSaveEdit: (fieldId: string) => void;
  onCancelEdit: () => void;
}

const SECTION_ORDER: FieldSection[] = ["supplier", "invoice", "customer", "totals"];

function parseAmount(raw: string): number {
  const cleaned = raw.replace(/,/g, "").replace(/\s+/g, "");
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function formatAmount(val: number): string {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function WorksheetPane({
  document: doc,
  selectedFieldId,
  editingFieldId,
  editDraft,
  recentlyConfirmedIds,
  t,
  fieldRowRefs,
  onSelectField,
  onConfirmField,
  onConfirmAllClean,
  onStartEdit,
  onChangeDraft,
  onSaveEdit,
  onCancelEdit,
}: WorksheetPaneProps) {
  const [expandedOcrIds, setExpandedOcrIds] = useState<Set<string>>(new Set());

  const problemFields = doc.fields.filter((f) => f.state === "problem");
  const cleanSuggestedCount = doc.fields.filter((f) => f.state === "suggested").length;

  const subtotalField = doc.fields.find((f) => f.id === "subtotal");
  const taxField = doc.fields.find((f) => f.id === "tax_amount");
  const totalField = doc.fields.find((f) => f.id === "total");

  const subtotalNum = parseAmount(subtotalField?.value ?? doc.subtotal);
  const taxNum = parseAmount(taxField?.value ?? doc.taxAmount);
  const totalNum = parseAmount(totalField?.value ?? doc.total);
  const computedTotal = subtotalNum + taxNum;
  const totalMismatch = Math.abs(computedTotal - totalNum) > 0.01;

  const lineItemsSum = doc.lineItems.reduce((acc, item) => acc + item.numericAmount, 0);
  const linesMismatch = Math.abs(lineItemsSum - subtotalNum) > 0.01;

  const toggleOcr = (fieldId: string) => {
    setExpandedOcrIds((prev) => {
      const next = new Set(prev);
      if (next.has(fieldId)) next.delete(fieldId);
      else next.add(fieldId);
      return next;
    });
  };

  const jumpToField = (fieldId: string) => {
    onSelectField(fieldId);
    fieldRowRefs.current[fieldId]?.scrollIntoView({ block: "center", behavior: "auto" });
    fieldRowRefs.current[fieldId]?.focus();
  };

  const renderFieldRow = (field: InvoiceField) => {
    const isSelected = selectedFieldId === field.id;
    const isEditing = editingFieldId === field.id;
    const isOcrOpen = expandedOcrIds.has(field.id);
    const label = t.fieldLabels[field.key] ?? field.key;
    const pct = Math.round(field.confidence * 100);

    return (
      <div
        key={field.id}
        ref={(el) => {
          fieldRowRefs.current[field.id] = el;
        }}
        className="field-row"
        data-state={field.state}
        data-selected={isSelected ? "true" : "false"}
        tabIndex={0}
        onClick={() => onSelectField(field.id)}
        onFocus={() => onSelectField(field.id)}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "Enter") {
            e.preventDefault();
            if (field.state === "suggested") {
              onConfirmField(field.id);
            } else {
              onStartEdit(field);
            }
          }
        }}
      >
        <StateMark
          state={field.state}
          t={t}
          animateDraw={recentlyConfirmedIds.has(field.id)}
        />

        <span className="field-label">{label}</span>

        <div className="field-value-col">
          {isEditing ? (
            <div
              className="field-edit-row"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                type="text"
                className={`field-edit-input ${field.isMono ? "mono" : ""}`}
                value={editDraft}
                autoFocus
                aria-label={label}
                onChange={(e) => onChangeDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    onSaveEdit(field.id);
                  } else if (e.key === "Escape") {
                    e.preventDefault();
                    onCancelEdit();
                  }
                }}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onSaveEdit(field.id)}
              >
                {t.actions.save}
              </button>
              <button type="button" className="btn" onClick={onCancelEdit}>
                {t.actions.cancel}
              </button>
            </div>
          ) : (
            <div className="field-value-top">
              <span
                className={`field-value-text ${field.isMono ? "mono" : ""}`}
                data-state={field.state}
                data-amount={field.isAmount ? "true" : "false"}
              >
                {field.isLtr ? <bdi dir="ltr">{field.value}</bdi> : field.value}
              </span>
            </div>
          )}

          {field.state === "corrected" && field.originalValue && (
            <span className="field-was">
              {t.wasValue(field.originalValue)}
            </span>
          )}

          {field.state === "problem" && field.problem && (
            <span className="field-problem-msg prose-limit">
              {t.formatProblem(field.problem)}
            </span>
          )}

          {isSelected && !isEditing && (
            <div
              className="field-row-actions"
              onClick={(e) => e.stopPropagation()}
            >
              {field.state !== "confirmed" && field.state !== "corrected" && (
                <button
                  type="button"
                  className="field-inline-btn"
                  onClick={() => onConfirmField(field.id)}
                >
                  {t.actions.confirm}
                </button>
              )}
              <button
                type="button"
                className="field-inline-btn"
                onClick={() => onStartEdit(field)}
              >
                {t.actions.edit}
              </button>
              <button
                type="button"
                className="field-ocr-toggle"
                aria-expanded={isOcrOpen}
                onClick={() => toggleOcr(field.id)}
              >
                {t.actions.rawOcr} ({pct}%)
              </button>
            </div>
          )}

          {isOcrOpen && (
            <div className="field-ocr-box" onClick={(e) => e.stopPropagation()}>
              <bdi dir="ltr">{field.rawOcr}</bdi>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="worksheet-summary">
        <div className="worksheet-summary-header">
          <p className="worksheet-summary-title prose-limit">
            {problemFields.length > 0
              ? t.attentionSummary(problemFields.length)
              : t.attentionClear}
          </p>
          {cleanSuggestedCount > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onConfirmAllClean}
            >
              {t.actions.confirmAllClean}
            </button>
          )}
        </div>

        {problemFields.length > 0 && (
          <ul className="issue-jump-list">
            {problemFields.map((field) => (
              <li key={`jump-${field.id}`}>
                <button
                  type="button"
                  className="issue-jump-btn"
                  onClick={() => jumpToField(field.id)}
                >
                  {field.problem ? t.formatProblem(field.problem) : t.fieldLabels[field.key]}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Attention rows first */}
      {problemFields.length > 0 && (
        <section aria-label={t.sections.attention}>
          <h2 className="worksheet-section-heading">{t.sections.attention}</h2>
          {problemFields.map(renderFieldRow)}
        </section>
      )}

      {/* Remaining non-problem fields grouped under quiet headings */}
      {SECTION_ORDER.map((sectionKey) => {
        const rows = doc.fields.filter(
          (f) => f.section === sectionKey && f.state !== "problem"
        );
        if (rows.length === 0) return null;
        return (
          <section key={sectionKey} aria-label={t.sections[sectionKey]}>
            <h2 className="worksheet-section-heading">{t.sections[sectionKey]}</h2>
            {rows.map(renderFieldRow)}
          </section>
        );
      })}

      {/* Line items table */}
      <section aria-label={t.sections.line_items}>
        <h2 className="worksheet-section-heading">{t.sections.line_items}</h2>
        <div className="line-items-wrap">
          <table className="line-items-table">
            <thead>
              <tr>
                <th>{t.lineItemsHeader.description}</th>
                <th className="num-col">{t.lineItemsHeader.quantity}</th>
                <th className="num-col">{t.lineItemsHeader.unitPrice}</th>
                <th className="num-col">{t.lineItemsHeader.amount}</th>
              </tr>
            </thead>
            <tbody>
              {doc.lineItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td className="num-col">
                    <bdi dir="ltr">{item.quantity}</bdi>
                  </td>
                  <td className="num-col">
                    <bdi dir="ltr">{item.unitPrice}</bdi>
                  </td>
                  <td className="num-col">
                    <bdi dir="ltr">{item.amount}</bdi>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="line-items-check prose-limit" data-mismatch={linesMismatch ? "true" : "false"}>
            {t.lineItemsSubtotalCheck(
              formatAmount(lineItemsSum),
              subtotalField?.value ?? doc.subtotal,
              !linesMismatch
            )}
          </p>
        </div>
      </section>

      {/* Accounting totals block (section 4.4) */}
      <section className="accounting-block" aria-label={t.sections.totals}>
        <div className="accounting-row subtotal-rule">
          <span>{t.lineItemsSubtotalLabel}</span>
          <span className="accounting-amount">
            <bdi dir="ltr">{subtotalField?.value ?? doc.subtotal}</bdi>
          </span>
        </div>
        <div className="accounting-row">
          <span>{t.lineItemsTaxLabel(doc.taxRate)}</span>
          <span className="accounting-amount">
            <bdi dir="ltr">{taxField?.value ?? doc.taxAmount}</bdi>
          </span>
        </div>
        <div
          className="accounting-row grand-total"
          data-mismatch={totalMismatch ? "true" : "false"}
        >
          <span>{t.lineItemsTotalLabel}</span>
          <span className="accounting-amount">
            <bdi dir="ltr">
              {totalField?.value ?? doc.total} {doc.currency}
            </bdi>
          </span>
        </div>
        {totalMismatch && (
          <p className="accounting-mismatch-note prose-limit">
            {t.totalsArithmeticNote(
              formatAmount(subtotalNum),
              formatAmount(taxNum),
              formatAmount(computedTotal),
              formatAmount(totalNum)
            )}
          </p>
        )}
      </section>

      <div className="worksheet-footer-note">
        <span>{t.shortcutsHint}</span>
      </div>
    </>
  );
}

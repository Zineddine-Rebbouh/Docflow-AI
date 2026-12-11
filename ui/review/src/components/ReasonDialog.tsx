import { useEffect, useRef } from "react";
import type { Translations } from "../i18n/translations";

interface ReasonDialogProps {
  open: boolean;
  title: string;
  prompt: string;
  placeholder: string;
  confirmLabel: string;
  confirmTone: "primary" | "danger";
  reason: string;
  error: string | null;
  t: Translations;
  onChangeReason: (val: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ReasonDialog({
  open,
  title,
  prompt,
  placeholder,
  confirmLabel,
  confirmTone,
  reason,
  error,
  t,
  onChangeReason,
  onCancel,
  onConfirm,
}: ReasonDialogProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (open) {
      textareaRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="dialog-scrim"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-heading"
      onKeyDown={(e) => {
        if (e.key === "Escape") onCancel();
      }}
    >
      <div className="dialog-box">
        <h2 id="dialog-heading" className="dialog-title">
          {title}
        </h2>
        <p className="dialog-prompt prose-limit">{prompt}</p>
        <textarea
          ref={textareaRef}
          className="dialog-textarea"
          placeholder={placeholder}
          value={reason}
          onChange={(e) => onChangeReason(e.target.value)}
        />
        {error && (
          <p className="dialog-error" role="alert">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          <button type="button" className="btn" onClick={onCancel}>
            {t.actions.cancel}
          </button>
          <button
            type="button"
            className={`btn ${confirmTone === "primary" ? "btn-primary" : "btn-danger-text"}`}
            style={
              confirmTone === "danger"
                ? { borderColor: "var(--color-red)" }
                : undefined
            }
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

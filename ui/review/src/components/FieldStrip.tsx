import type { InvoiceField } from "../types";
import type { Translations } from "../i18n/translations";

interface FieldStripProps {
  fields: InvoiceField[];
  t: Translations;
  onSelectField?: (fieldId: string) => void;
}

export function FieldStrip({ fields, t, onSelectField }: FieldStripProps) {
  return (
    <div className="field-strip" role="group" aria-label={t.sections.attention}>
      {fields.map((field) => {
        const pct = Math.round(field.confidence * 100);
        const label = t.fieldLabels[field.key] ?? field.key;
        const stateText = t.stateA11y[field.state];
        const title = `${label}: ${stateText} (${t.confidenceLabel(pct)})`;

        return (
          <button
            key={field.id}
            type="button"
            className="field-strip-seg"
            data-state={field.state}
            data-interactive={onSelectField ? "true" : "false"}
            title={title}
            aria-label={title}
            tabIndex={onSelectField ? 0 : -1}
            onClick={(e) => {
              if (onSelectField) {
                e.stopPropagation();
                onSelectField(field.id);
              }
            }}
          />
        );
      })}
    </div>
  );
}

# Annotation Guidelines

## Goal

Label invoice fields so extraction quality can be measured consistently.

## Fields

| Field          | Type   | Notes                                  |
|----------------|--------|----------------------------------------|
| supplier_name  | text   | As printed, no title case changes      |
| invoice_number | text   | Keep prefixes and punctuation          |
| invoice_date   | date   | ISO `YYYY-MM-DD`                       |
| currency       | ISO4217| `EUR`, `USD`, `GBP`                    |
| subtotal       | decimal| Dot separator, no thousands separator  |
| tax            | decimal| Total tax amount, not the rate         |
| total          | decimal| Amount due                             |

## Rules

- If a field is missing, leave it empty; do not guess.
- Amounts: two decimal places, dot separator.
- Flag ambiguous cases in the review UI instead of picking a value.

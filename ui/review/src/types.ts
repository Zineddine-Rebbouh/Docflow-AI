export type Locale = "en" | "fr" | "ar";
export type Theme = "light" | "dark";
export type QueueFilter = "all" | "problems" | "low_confidence" | "duplicates";

export type FieldState = "suggested" | "confirmed" | "corrected" | "problem";
export type FieldSection = "supplier" | "invoice" | "customer" | "totals";

export interface BBox {
  page: number;
  /** Normalized 0..1 coordinates on the unmirrored physical page */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LocalizedProblem {
  code: "totals_mismatch" | "ambiguous_date" | "possible_duplicate" | "vat_out_of_range" | "low_legibility";
  params?: Record<string, string>;
}

export interface InvoiceField {
  id: string;
  key: string;
  section: FieldSection;
  value: string;
  originalValue?: string;
  rawOcr: string;
  confidence: number;
  state: FieldState;
  problem?: LocalizedProblem;
  isMono?: boolean;
  isAmount?: boolean;
  isLtr?: boolean;
  bbox?: BBox;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: string;
  unitPrice: string;
  amount: string;
  numericAmount: number;
  bbox?: BBox;
}

export interface PaperLine {
  text: string;
  x: number;
  y: number;
  w: number;
  h: number;
  align?: "left" | "right" | "center";
  bold?: boolean;
  mono?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
  fieldId?: string;
}

export interface InvoicePageData {
  pageNumber: number;
  headerTitle: string;
  headerSubtitle: string;
  lines: PaperLine[];
}

export interface DecisionMeta {
  decision: "approved" | "rejected";
  initials: string;
  date: string;
  reason?: string;
}

export interface InvoiceDocument {
  id: string;
  filename: string;
  docLanguage: Locale;
  pageCount: number;
  supplierName: string;
  invoiceNumber: string;
  invoiceDate: string;
  currency: string;
  subtotal: string;
  taxRate: string;
  taxAmount: string;
  total: string;
  numericSubtotal: number;
  numericTax: number;
  numericTotal: number;
  receivedMinutesAgo: number;
  status: "waiting" | "approved" | "rejected";
  decisionMeta?: DecisionMeta;
  lowConfidence: boolean;
  possibleDuplicateOf?: string;
  fields: InvoiceField[];
  lineItems: LineItem[];
  pages: InvoicePageData[];
}

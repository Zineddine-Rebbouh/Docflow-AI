import type { Locale, LocalizedProblem, FieldSection } from "../types";

export interface Translations {
  appName: string;
  deskTitle: string;
  queueNav: string;
  themeToDark: string;
  themeToLight: string;
  languageLabel: string;
  startReviewing: string;
  searchPlaceholder: string;
  filters: {
    all: string;
    problems: string;
    low_confidence: string;
    duplicates: string;
  };
  queueSummary: (waiting: number, problems: number) => string;
  queueEmpty: string;
  queueFilteredEmpty: string;
  queueErrorTitle: string;
  queueErrorAction: string;
  relativeTime: (minutes: number) => string;
  positionOf: (index: number, total: number) => string;
  states: {
    suggested: string;
    confirmed: string;
    corrected: string;
    problem: string;
  };
  stateA11y: {
    suggested: string;
    confirmed: string;
    corrected: string;
    problem: string;
  };
  fieldLabels: Record<string, string>;
  sections: Record<FieldSection | "attention" | "line_items", string>;
  attentionSummary: (count: number) => string;
  attentionClear: string;
  actions: {
    confirm: string;
    confirmAllClean: string;
    edit: string;
    save: string;
    cancel: string;
    approveInvoice: string;
    approveAnyway: string;
    reject: string;
    undo: string;
    tryAgain: string;
    showEveryRead: string;
    rawOcr: string;
    fit: string;
    rotate: string;
    zoomIn: string;
    zoomOut: string;
    prevPage: string;
    nextPage: string;
    pageOf: (page: number, total: number) => string;
  };
  tabs: {
    document: string;
    fields: string;
  };
  wasValue: (original: string) => string;
  confidenceLabel: (pct: number) => string;
  approveBlockedReason: string;
  totalsArithmeticNote: (subtotal: string, tax: string, computed: string, extracted: string) => string;
  lineItemsHeader: {
    description: string;
    quantity: string;
    unitPrice: string;
    amount: string;
  };
  lineItemsSubtotalCheck: (linesSum: string, extracted: string, matches: boolean) => string;
  lineItemsSubtotalLabel: string;
  lineItemsTaxLabel: (rate: string) => string;
  lineItemsTotalLabel: string;
  dialogs: {
    rejectTitle: string;
    rejectPrompt: string;
    rejectPlaceholder: string;
    rejectConfirm: string;
    approveAnywayTitle: string;
    approveAnywayPrompt: string;
    approveAnywayPlaceholder: string;
    approveAnywayConfirm: string;
    reasonRequired: string;
  };
  toast: {
    approved: (invoiceNumber: string) => string;
    rejected: (invoiceNumber: string) => string;
  };
  stamp: {
    approved: string;
    rejected: string;
  };
  shortcutsHint: string;
  simulateError: string;
  simulateEmpty: string;
  restoreQueue: string;
  formatProblem: (problem: LocalizedProblem) => string;
}

const en: Translations = {
  appName: "DocuFlow",
  deskTitle: "Desk",
  queueNav: "Queue",
  themeToDark: "Night desk",
  themeToLight: "Day desk",
  languageLabel: "Interface language",
  startReviewing: "Start reviewing",
  searchPlaceholder: "Search...",
  filters: {
    all: "All",
    problems: "Problems",
    low_confidence: "Low confidence",
    duplicates: "Possible duplicates",
  },
  queueSummary: (waiting, problems) => {
    const invWord = waiting === 1 ? "invoice is" : "invoices are";
    const probWord = problems === 1 ? "has problems" : "have problems";
    return `${waiting} ${invWord} waiting. ${problems} ${probWord}.`;
  },
  queueEmpty: "The queue is clear. New invoices appear here as soon as they are read.",
  queueFilteredEmpty: "No invoices match this filter or search.",
  queueErrorTitle: "Could not load the review queue from the server.",
  queueErrorAction: "Try again",
  relativeTime: (minutes) => {
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  },
  positionOf: (index, total) => `${index} of ${total}`,
  states: {
    suggested: "Suggested",
    confirmed: "Confirmed",
    corrected: "Corrected",
    problem: "Needs attention",
  },
  stateA11y: {
    suggested: "Suggested by machine",
    confirmed: "Confirmed by you",
    corrected: "Corrected and confirmed by you",
    problem: "Needs attention",
  },
  fieldLabels: {
    supplier_name: "Supplier",
    supplier_tax_id: "Supplier tax ID",
    invoice_number: "Invoice number",
    invoice_date: "Invoice date",
    due_date: "Due date",
    currency: "Currency",
    customer_name: "Customer",
    customer_tax_id: "Customer tax ID",
    subtotal: "Subtotal",
    tax_amount: "Tax",
    total: "Total",
  },
  sections: {
    attention: "Attention",
    supplier: "Supplier",
    invoice: "Invoice",
    customer: "Customer",
    totals: "Totals",
    line_items: "Line items",
  },
  attentionSummary: (count) =>
    count === 1 ? "1 thing needs your decision" : `${count} things need your decision`,
  attentionClear: "All fields are clear of problems.",
  actions: {
    confirm: "Confirm",
    confirmAllClean: "Confirm all clean fields",
    edit: "Edit",
    save: "Save",
    cancel: "Cancel",
    approveInvoice: "Approve invoice",
    approveAnyway: "Approve anyway",
    reject: "Reject",
    undo: "Undo",
    tryAgain: "Try again",
    showEveryRead: "Show every read",
    rawOcr: "Raw OCR",
    fit: "Fit",
    rotate: "Rotate",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    prevPage: "Previous page",
    nextPage: "Next page",
    pageOf: (page, total) => `page ${page}/${total}`,
  },
  tabs: {
    document: "Document",
    fields: "Fields",
  },
  wasValue: (original) => `was ${original}`,
  confidenceLabel: (pct) => `${pct}% machine confidence`,
  approveBlockedReason: "Resolve the remaining problem fields, or choose Approve anyway with a reason.",
  totalsArithmeticNote: (subtotal, tax, computed, extracted) =>
    `${subtotal} + ${tax} = ${computed}. The invoice says ${extracted}.`,
  lineItemsHeader: {
    description: "Description",
    quantity: "Qty",
    unitPrice: "Unit price",
    amount: "Amount",
  },
  lineItemsSubtotalCheck: (linesSum, extracted, matches) =>
    matches
      ? `Line items sum to ${linesSum}, matching the extracted subtotal.`
      : `Line items sum to ${linesSum}, while the extracted subtotal says ${extracted}.`,
  lineItemsSubtotalLabel: "Subtotal",
  lineItemsTaxLabel: (rate) => `Tax (${rate})`,
  lineItemsTotalLabel: "Total",
  dialogs: {
    rejectTitle: "Reject invoice",
    rejectPrompt: "Write why this invoice is being rejected so the audit trail stays clear.",
    rejectPlaceholder: "Example: Totals do not match the signed delivery note.",
    rejectConfirm: "Reject",
    approveAnywayTitle: "Approve with unresolved problems",
    approveAnywayPrompt: "One or more fields still need attention. Record a short reason before approving.",
    approveAnywayPlaceholder: "Example: Confirmed supplier typo by phone; ledger entry adjusted.",
    approveAnywayConfirm: "Approve invoice",
    reasonRequired: "Enter a short reason before continuing.",
  },
  toast: {
    approved: (invoiceNumber) => `Approved ${invoiceNumber}.`,
    rejected: (invoiceNumber) => `Rejected ${invoiceNumber}.`,
  },
  stamp: {
    approved: "Approved",
    rejected: "Rejected",
  },
  shortcutsHint: "Y confirm field, Shift+Y confirm all clean, E edit, Arrows navigate",
  simulateError: "Error state",
  simulateEmpty: "Empty state",
  restoreQueue: "Restore",
  formatProblem: (problem) => {
    switch (problem.code) {
      case "totals_mismatch":
        return "Total doesn't add up";
      case "ambiguous_date":
        return `Date is ambiguous: ${problem.params?.raw ?? ""} could be ${problem.params?.optA ?? ""} or ${problem.params?.optB ?? ""}`;
      case "possible_duplicate":
        return `Possible duplicate of ${problem.params?.duplicateId ?? ""} from the same supplier`;
      case "vat_out_of_range":
        return "Tax rate is outside expected bounds";
      case "low_legibility":
        return "Print is faint; check against the page";
    }
  },
};

const fr: Translations = {
  appName: "DocuFlow",
  deskTitle: "Bureau",
  queueNav: "File",
  themeToDark: "Bureau nuit",
  themeToLight: "Bureau jour",
  languageLabel: "Langue de l'interface",
  startReviewing: "Commencer la révision",
  searchPlaceholder: "Rechercher...",
  filters: {
    all: "Toutes",
    problems: "Problèmes",
    low_confidence: "Faible confiance",
    duplicates: "Doublons possibles",
  },
  queueSummary: (waiting, problems) => {
    const invWord = waiting === 1 ? "facture attend" : "factures attendent";
    const probWord = problems === 1 ? "présente un problème" : "présentent des problèmes";
    return `${waiting} ${invWord}. ${problems} ${probWord}.`;
  },
  queueEmpty: "La file est vide. Les nouvelles factures apparaissent ici dès leur lecture.",
  queueFilteredEmpty: "Aucune facture ne correspond à ce filtre ou à cette recherche.",
  queueErrorTitle: "Impossible de charger la file de révision depuis le serveur.",
  queueErrorAction: "Réessayer",
  relativeTime: (minutes) => {
    if (minutes < 1) return "à l'instant";
    if (minutes < 60) return `il y a ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    return hours === 1 ? "il y a 1 heure" : `il y a ${hours} heures`;
  },
  positionOf: (index, total) => `${index} sur ${total}`,
  states: {
    suggested: "Suggéré",
    confirmed: "Confirmé",
    corrected: "Corrigé",
    problem: "À vérifier",
  },
  stateA11y: {
    suggested: "Suggéré par la machine",
    confirmed: "Confirmé par vous",
    corrected: "Corrigé et confirmé par vous",
    problem: "À vérifier",
  },
  fieldLabels: {
    supplier_name: "Fournisseur",
    supplier_tax_id: "Identifiant fiscal fournisseur",
    invoice_number: "Numéro de facture",
    invoice_date: "Date de facture",
    due_date: "Date d'échéance",
    currency: "Devise",
    customer_name: "Client",
    customer_tax_id: "Identifiant fiscal client",
    subtotal: "Sous-total HT",
    tax_amount: "TVA",
    total: "Total TTC",
  },
  sections: {
    attention: "Points à trancher",
    supplier: "Fournisseur",
    invoice: "Facture",
    customer: "Client",
    totals: "Totaux",
    line_items: "Lignes de facture",
  },
  attentionSummary: (count) =>
    count === 1 ? "1 point demande votre décision" : `${count} points demandent votre décision`,
  attentionClear: "Aucun champ ne présente de problème.",
  actions: {
    confirm: "Confirmer",
    confirmAllClean: "Confirmer tous les champs valides",
    edit: "Modifier",
    save: "Enregistrer",
    cancel: "Annuler",
    approveInvoice: "Approuver la facture",
    approveAnyway: "Approuver quand même",
    reject: "Rejeter",
    undo: "Annuler l'action",
    tryAgain: "Réessayer",
    showEveryRead: "Afficher chaque lecture",
    rawOcr: "OCR brut",
    fit: "Ajuster",
    rotate: "Pivoter",
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    prevPage: "Page précédente",
    nextPage: "Page suivante",
    pageOf: (page, total) => `page ${page}/${total}`,
  },
  tabs: {
    document: "Document",
    fields: "Champs",
  },
  wasValue: (original) => `était ${original}`,
  confidenceLabel: (pct) => `Confiance machine ${pct} %`,
  approveBlockedReason: "Réglez les champs problématiques ou choisissez Approuver quand même avec un motif.",
  totalsArithmeticNote: (subtotal, tax, computed, extracted) =>
    `${subtotal} + ${tax} = ${computed}. La facture indique ${extracted}.`,
  lineItemsHeader: {
    description: "Désignation",
    quantity: "Qté",
    unitPrice: "Prix unitaire",
    amount: "Montant",
  },
  lineItemsSubtotalCheck: (linesSum, extracted, matches) =>
    matches
      ? `La somme des lignes fait ${linesSum}, conforme au sous-total extrait.`
      : `La somme des lignes fait ${linesSum}, alors que le sous-total extrait indique ${extracted}.`,
  lineItemsSubtotalLabel: "Sous-total HT",
  lineItemsTaxLabel: (rate) => `TVA (${rate})`,
  lineItemsTotalLabel: "Total TTC",
  dialogs: {
    rejectTitle: "Rejeter la facture",
    rejectPrompt: "Indiquez la raison du rejet pour garder une piste d'audit claire.",
    rejectPlaceholder: "Exemple : Les totaux ne correspondent pas au bon de livraison.",
    rejectConfirm: "Rejeter",
    approveAnywayTitle: "Approuver avec des problèmes non résolus",
    approveAnywayPrompt: "Un ou plusieurs champs restent à vérifier. Saisissez un court motif avant d'approuver.",
    approveAnywayPlaceholder: "Exemple : Erreur d'impression confirmée avec le fournisseur.",
    approveAnywayConfirm: "Approuver la facture",
    reasonRequired: "Veuillez saisir un motif avant de continuer.",
  },
  toast: {
    approved: (invoiceNumber) => `Facture ${invoiceNumber} approuvée.`,
    rejected: (invoiceNumber) => `Facture ${invoiceNumber} rejetée.`,
  },
  stamp: {
    approved: "Approuvée",
    rejected: "Rejetée",
  },
  shortcutsHint: "Y confirmer le champ, Maj+Y tout confirmer, E modifier, Flèches naviguer",
  simulateError: "État erreur",
  simulateEmpty: "État vide",
  restoreQueue: "Rétablir",
  formatProblem: (problem) => {
    switch (problem.code) {
      case "totals_mismatch":
        return "Le total ne correspond pas à la somme";
      case "ambiguous_date":
        return `Date ambiguë : ${problem.params?.raw ?? ""} peut être le ${problem.params?.optA_fr ?? problem.params?.optA ?? ""} ou le ${problem.params?.optB_fr ?? problem.params?.optB ?? ""}`;
      case "possible_duplicate":
        return `Doublon possible de ${problem.params?.duplicateId ?? ""} du même fournisseur`;
      case "vat_out_of_range":
        return "Le taux de TVA sort des limites attendues";
      case "low_legibility":
        return "Impression pâle ; vérifier sur la page";
    }
  },
};

const ar: Translations = {
  appName: "DocuFlow",
  deskTitle: "المكتب",
  queueNav: "قائمة المراجعة",
  themeToDark: "المكتب الليلي",
  themeToLight: "المكتب النهاري",
  languageLabel: "لغة الواجهة",
  startReviewing: "بدء المراجعة",
  searchPlaceholder: "بحث...",
  filters: {
    all: "الكل",
    problems: "بها مشكلات",
    low_confidence: "ثقة منخفضة",
    duplicates: "تكرار محتمل",
  },
  queueSummary: (waiting, problems) =>
    `تنتظر ${waiting} فاتورة للمراجعة. توجد مشكلات في ${problems} منها.`,
  queueEmpty: "قائمة المراجعة فارغة. ستظهر الفواتير الجديدة هنا فور قراءتها.",
  queueFilteredEmpty: "لا توجد فواتير تطابق هذا التصنيف أو البحث.",
  queueErrorTitle: "تعذّر تحميل قائمة المراجعة من الخادم.",
  queueErrorAction: "إعادة المحاولة",
  relativeTime: (minutes) => {
    if (minutes < 1) return "الآن";
    if (minutes < 60) return `منذ ${minutes} د`;
    const hours = Math.floor(minutes / 60);
    return hours === 1 ? "منذ ساعة" : `منذ ${hours} ساعات`;
  },
  positionOf: (index, total) => `${index} من ${total}`,
  states: {
    suggested: "مقترَح",
    confirmed: "مؤكَّد",
    corrected: "مصحَّح",
    problem: "يحتاج إلى انتباه",
  },
  stateA11y: {
    suggested: "مقترَح من الآلة",
    confirmed: "مؤكَّد من قِبلك",
    corrected: "مصحَّح ومؤكَّد من قِبلك",
    problem: "يحتاج إلى انتباه",
  },
  fieldLabels: {
    supplier_name: "المورّد",
    supplier_tax_id: "الرقم الضريبي للمورّد",
    invoice_number: "رقم الفاتورة",
    invoice_date: "تاريخ الفاتورة",
    due_date: "تاريخ الاستحقاق",
    currency: "العملة",
    customer_name: "العميل",
    customer_tax_id: "الرقم الضريبي للعميل",
    subtotal: "المجموع الفرعي",
    tax_amount: "الضريبة",
    total: "الإجمالي",
  },
  sections: {
    attention: "تحتاج إلى قرار",
    supplier: "المورّد",
    invoice: "بيانات الفاتورة",
    customer: "العميل",
    totals: "المجاميع",
    line_items: "بنود الفاتورة",
  },
  attentionSummary: (count) =>
    count === 1 ? "أمر واحد يحتاج إلى قرارك" : `${count} أمور تحتاج إلى قرارك`,
  attentionClear: "جميع الحقول خالية من المشكلات.",
  actions: {
    confirm: "تأكيد",
    confirmAllClean: "تأكيد جميع الحقول السليمة",
    edit: "تعديل",
    save: "حفظ",
    cancel: "إلغاء",
    approveInvoice: "اعتماد الفاتورة",
    approveAnyway: "اعتماد على أي حال",
    reject: "رفض",
    undo: "تراجع",
    tryAgain: "إعادة المحاولة",
    showEveryRead: "إظهار كل القراءات",
    rawOcr: "النص المقروء آلياً",
    fit: "ملاءمة",
    rotate: "تدوير",
    zoomIn: "تكبير",
    zoomOut: "تصغير",
    prevPage: "الصفحة السابقة",
    nextPage: "الصفحة التالية",
    pageOf: (page, total) => `صفحة ${page}/${total}`,
  },
  tabs: {
    document: "المستند",
    fields: "الحقول",
  },
  wasValue: (original) => `كان ${original}`,
  confidenceLabel: (pct) => `ثقة القراءة الآلية ${pct}%`,
  approveBlockedReason: "عالج الحقول التي بها مشكلات أولاً، أو اختر اعتماد على أي حال مع ذكر السبب.",
  totalsArithmeticNote: (subtotal, tax, computed, extracted) =>
    `${subtotal} + ${tax} = ${computed}. الفاتورة تذكر ${extracted}.`,
  lineItemsHeader: {
    description: "البيان",
    quantity: "الكمية",
    unitPrice: "سعر الوحدة",
    amount: "المبلغ",
  },
  lineItemsSubtotalCheck: (linesSum, extracted, matches) =>
    matches
      ? `مجموع البنود يساوي ${linesSum} ويطابق المجموع الفرعي المستخرج.`
      : `مجموع البنود يساوي ${linesSum} بينما المجموع الفرعي المستخرج هو ${extracted}.`,
  lineItemsSubtotalLabel: "المجموع الفرعي",
  lineItemsTaxLabel: (rate) => `الضريبة (${rate})`,
  lineItemsTotalLabel: "الإجمالي",
  dialogs: {
    rejectTitle: "رفض الفاتورة",
    rejectPrompt: "اكتب سبب رفض هذه الفاتورة لتوثيق سجل المراجعة.",
    rejectPlaceholder: "مثال: الإجمالي لا يطابق سند التسليم الموقّع.",
    rejectConfirm: "رفض",
    approveAnywayTitle: "اعتماد مع وجود مشكلات غير محلولة",
    approveAnywayPrompt: "لا يزال هناك حقل أو أكثر يحتاج إلى انتباه. اكتب سبباً موجزاً قبل الاعتماد.",
    approveAnywayPlaceholder: "مثال: تم تأكيد الخطأ المطبعي هاتفياً مع المورّد.",
    approveAnywayConfirm: "اعتماد الفاتورة",
    reasonRequired: "يرجى إدخال سبب موجز قبل المتابعة.",
  },
  toast: {
    approved: (invoiceNumber) => `تم اعتماد ${invoiceNumber}.`,
    rejected: (invoiceNumber) => `تم رفض ${invoiceNumber}.`,
  },
  stamp: {
    approved: "معتمدة",
    rejected: "مرفوضة",
  },
  shortcutsHint: "Y لتأكيد الحقل، Shift+Y لتأكيد الحقول السليمة، E للتعديل، الأسهم للتنقل",
  simulateError: "حالة خطأ",
  simulateEmpty: "حالة فراغ",
  restoreQueue: "استعادة",
  formatProblem: (problem) => {
    switch (problem.code) {
      case "totals_mismatch":
        return "الإجمالي لا يتطابق حسابياً";
      case "ambiguous_date":
        return `التاريخ ملتبس: \u2066${problem.params?.raw ?? ""}\u2069 قد يعني ${problem.params?.optA_ar ?? problem.params?.optA ?? ""} أو ${problem.params?.optB_ar ?? problem.params?.optB ?? ""}`;
      case "possible_duplicate":
        return `تكرار محتمل للفاتورة \u2066${problem.params?.duplicateId ?? ""}\u2069 من المورّد نفسه`;
      case "vat_out_of_range":
        return "نسبة الضريبة خارج النطاق المعتاد";
      case "low_legibility":
        return "الطباعة باهتة؛ تحقّق من الصفحة";
    }
  },
};

export const translations: Record<Locale, Translations> = { en, fr, ar };

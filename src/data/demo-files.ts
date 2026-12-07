/**
 * Sample data for the Data page: the files Apex already reads, and one new file
 * waiting to be imported. Later the API returns these same shapes
 * (see docs/roadmap.md, Phase 3), so the components don't change.
 *
 * Story: the sample business has five sources. On Dec 7 the owner uploads the first
 * week of December's orders; Apex matched 7 of its 8 columns by itself, is unsure
 * about the "Rep" column, and found 3 rows without a customer name.
 */
import type { DataSourceKey } from "@/config/data-sources";

const day = (month: number, date: number, hour = 0, minute = 0) =>
  new Date(Date.UTC(2026, month, date, hour, minute)); // month: 0 = January

/** What Apex reads a file as. Translation keys: messages → App.data.tables */
export type TableKey = "orders" | "customers" | "products" | "invoices" | "stock";

// ---- The files Apex already reads ----

/** Translation keys: messages → App.data.sources.issues */
export type IssueKey = "missingPhone" | "repeatedInvoiceNumber";

export type SourceFile = {
  /** the name the owner gave the file or sheet (not translated) */
  name: string;
  type: DataSourceKey;
  table: TableKey;
  rows: number;
  /** last upload, or last sync for a connected sheet */
  updated: Date;
  /** a connected sheet that updates by itself (shows "synced" instead of "updated") */
  synced?: boolean;
  /** rows with a problem, by kind */
  issues: { key: IssueKey; rows: number }[];
};

export const demoSources: SourceFile[] = [
  { name: "orders_2026.xlsx", type: "excel", table: "orders", rows: 41_280, updated: day(11, 6), issues: [] },
  {
    name: "customers.csv",
    type: "csv",
    table: "customers",
    rows: 612,
    updated: day(11, 1),
    issues: [{ key: "missingPhone", rows: 31 }],
  },
  { name: "products.xlsx", type: "excel", table: "products", rows: 184, updated: day(10, 28), issues: [] },
  {
    name: "invoices_q4.csv",
    type: "csv",
    table: "invoices",
    rows: 2_140,
    updated: day(11, 5),
    issues: [{ key: "repeatedInvoiceNumber", rows: 18 }],
  },
  {
    name: "Daily stock count",
    type: "sheets",
    table: "stock",
    rows: 184,
    updated: day(11, 7, 5, 58),
    synced: true,
    issues: [],
  },
];

/** Share of rows without a problem: 1 = complete, 0.95 = 5% of rows need a look */
export function completeness(source: SourceFile) {
  const rowsWithIssues = source.issues.reduce((sum, issue) => sum + issue.rows, 0);
  return 1 - rowsWithIssues / source.rows;
}

// ---- The file being imported ----

/** Translation keys: messages → App.data.import.fields / notes / reasons / meanings */
export type ApexField = "orderId" | "orderDate" | "customer" | "product" | "quantity" | "unitPrice" | "salesRep";
export type FieldNote = "dayMonthYear" | "cartons" | "usd";
export type FixReason = "textDates" | "extraSpaces";
export type ProblemReason = "noCustomer";
export type TermMeaning = "carton" | "customer" | "salesRep";
/** Team members. Translation keys: messages → Demo.people */
export type PersonKey = "ahmed";

export type ImportColumn = {
  /** the column title in the owner's file, and a value from its first row (not translated) */
  column: string;
  example: string;
  /** the Apex field it goes into; null = this column is not imported */
  field: ApexField | null;
  note?: FieldNote;
  /** sure = Apex matched it alone · check = the owner must confirm · skipped = not imported */
  match: "sure" | "check" | "skipped";
  /** for "check": the team member Apex thinks the example value is */
  guess?: PersonKey;
};

export type ImportDraft = {
  file: string;
  sheet: string;
  table: TableKey;
  rows: number;
  columns: ImportColumn[];
  /** the first check: every row lands in exactly one group */
  checks: {
    ready: number;
    fixed: { rows: number; reasons: FixReason[] };
    needYou: { rows: number; reasons: ProblemReason[] };
    duplicates: number;
  };
  /** the owner's words Apex learned from this file */
  learnedTerms: { term: string; meaning: TermMeaning }[];
};

export const demoImport: ImportDraft = {
  file: "orders_dec_week1.xlsx",
  sheet: "Orders",
  table: "orders",
  rows: 812,
  columns: [
    { column: "Order No", example: "10452", field: "orderId", match: "sure" },
    { column: "Date", example: "01/12/2026", field: "orderDate", note: "dayMonthYear", match: "sure" },
    { column: "Cust", example: "Al Amal Market", field: "customer", match: "sure" },
    { column: "Item", example: "Sunflower Oil 1L", field: "product", match: "sure" },
    { column: "Qty (ctn)", example: "40", field: "quantity", note: "cartons", match: "sure" },
    { column: "Price", example: "12.00", field: "unitPrice", note: "usd", match: "sure" },
    { column: "Rep", example: "Ahmed F.", field: "salesRep", match: "check", guess: "ahmed" },
    { column: "Notes", example: "call before delivery", field: null, match: "skipped" },
  ],
  checks: {
    ready: 797,
    fixed: { rows: 12, reasons: ["textDates", "extraSpaces"] },
    needYou: { rows: 3, reasons: ["noCustomer"] },
    duplicates: 0,
  },
  learnedTerms: [
    { term: "ctn", meaning: "carton" },
    { term: "Cust", meaning: "customer" },
    { term: "Rep", meaning: "salesRep" },
  ],
};

/** Rows that go in now: ready + fixed (809). The rows that need the owner wait aside. */
export function importableRows(draft: ImportDraft) {
  return draft.checks.ready + draft.checks.fixed.rows;
}

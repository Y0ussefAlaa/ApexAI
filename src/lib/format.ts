/**
 * Number, money, percent, month, day and time formatting for both languages.
 * Always format numbers here — never type "$132,000" in a component.
 */
import { localeDirection, type Locale } from "@/i18n/routing";

// Western digits (0-9) in both languages for now, to match the design.
// For Arabic-Indic digits (٠١٢٣) or EGP, change it here only.
const numberLocale: Record<Locale, string> = {
  en: "en-US",
  ar: "en-US",
};
const CURRENCY = "USD";

// Month names follow the page language (Nov / نوفمبر); days and hours keep
// Western digits like the numbers above ("-u-nu-latn" = Latin digits).
const dateLocale: Record<Locale, string> = {
  en: "en-US",
  ar: "ar-u-nu-latn",
};

// Use the real minus sign (−) like the design, not a hyphen.
const minus = (s: string) => s.replace("-", "−");

// In Arabic pages a number like "−12%" can flip to "12%−".
// Wrapping it in an invisible left-to-right isolate keeps it readable.
const isolate = (s: string, locale: Locale) =>
  localeDirection[locale] === "rtl" ? `\u2066${s}\u2069` : s;

export function formatCurrency(
  value: number,
  locale: Locale,
  { compact = false, signed = false }: { compact?: boolean; signed?: boolean } = {},
) {
  const text = new Intl.NumberFormat(numberLocale[locale], {
    style: "currency",
    currency: CURRENCY,
    notation: compact ? "compact" : "standard",
    minimumFractionDigits: 0,
    maximumFractionDigits: compact ? 1 : 0, // $128K, $57.4K · $132,000
    signDisplay: signed ? "exceptZero" : "auto",
  }).format(value);
  return isolate(minus(text), locale);
}

export function formatPercent(
  value: number,
  locale: Locale,
  { signed = false, digits = 0 }: { signed?: boolean; digits?: number } = {},
) {
  const text = new Intl.NumberFormat(numberLocale[locale], {
    style: "percent",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    signDisplay: signed ? "exceptZero" : "auto",
  }).format(value);
  return isolate(minus(text), locale);
}

export function formatNumber(value: number, locale: Locale) {
  return isolate(minus(new Intl.NumberFormat(numberLocale[locale]).format(value)), locale);
}

// 1.4 → "1.4×"
export function formatMultiple(value: number, locale: Locale) {
  return isolate(`${new Intl.NumberFormat(numberLocale[locale]).format(value)}×`, locale);
}

// File names, column titles and codes ("orders_2026.xlsx") always read left to right,
// even inside an Arabic sentence.
export function formatLtr(text: string, locale: Locale) {
  return isolate(text, locale);
}

// ["212", "208"] → "212, 208" (Arabic uses its own comma: "212، 208")
export function formatList(items: string[], locale: Locale) {
  return items.join(locale === "ar" ? "، " : ", ");
}

// The demo dates are stored in UTC, so they are formatted in UTC too
// (otherwise a visitor in America would see "October" for 1 November).
export function formatMonth(date: Date, locale: Locale, month: "long" | "short" = "long") {
  return new Intl.DateTimeFormat(dateLocale[locale], { month, timeZone: "UTC" }).format(date);
}

// "Dec 6" / "6 ديسمبر"
export function formatDay(date: Date, locale: Locale) {
  return new Intl.DateTimeFormat(dateLocale[locale], { day: "numeric", month: "short", timeZone: "UTC" }).format(date);
}

// "05:58" (24-hour clock in both languages)
export function formatTime(date: Date, locale: Locale) {
  const text = new Intl.DateTimeFormat(dateLocale[locale], {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "UTC",
  }).format(date);
  return isolate(text, locale);
}

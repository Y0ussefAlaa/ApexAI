"use client";

/**
 * <ImportReview> — one file on its way in (client component: the owner confirms a column
 * match, then imports). Top to bottom: the four import steps, how each column of the file
 * matches an Apex field, the first check of the rows, and the Import button.
 *
 * It receives the draft as data, the way the API will send it after an upload.
 * Sample mode for now: "Import" only shows the result; nothing is saved.
 */
import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { Check, CircleCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { importableRows, type ImportColumn, type ImportDraft } from "@/data/demo-files";
import { formatList, formatLtr, formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

const stepKeys = ["upload", "sheet", "match", "check"] as const;

type ImportReviewProps = {
  draft: ImportDraft;
  className?: string;
};

export function ImportReview({ draft, className }: ImportReviewProps) {
  const t = useTranslations("App.data");
  const common = useTranslations("Common");
  const locale = useLocale();
  const id = useId();
  const [confirmed, setConfirmed] = useState(false);
  const [imported, setImported] = useState(false);
  const importButton = useRef<HTMLButtonElement>(null);
  const result = useRef<HTMLParagraphElement>(null);

  const { checks } = draft;
  const needsConfirmation = !confirmed && draft.columns.some((column) => column.match === "check");
  // 0 Upload · 1 Pick sheet · 2 Match columns · 3 Check & import · 4 = everything done
  const currentStep = imported ? stepKeys.length : needsConfirmation ? 2 : 3;
  const importable = importableRows(draft);
  const number = (value: number) => formatNumber(value, locale);
  // For messages like "{count, plural, one {{rows} row} other {{rows} rows}}"
  const rowCount = (value: number) => ({ count: value, rows: number(value) });

  function confirmMatch() {
    // Update the page right away, so the Import button is enabled before it gets the focus
    // (the Confirm button disappears, and keyboard focus should not get lost)
    flushSync(() => setConfirmed(true));
    importButton.current?.focus();
  }

  function runImport() {
    // TODO(backend): send the confirmed matches to the API, then show what it saved
    flushSync(() => setImported(true));
    result.current?.focus();
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cn("rounded-2xl border border-brand-soft/25 bg-card p-5 md:p-6", className)}
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="text-title font-semibold text-foreground">
            {t("import.title", { file: formatLtr(draft.file, locale) })}
          </h2>
          <p className="mt-1.5 text-meta text-muted-foreground">
            {[
              t("import.sheet", { sheet: formatLtr(draft.sheet, locale) }),
              t("rows", rowCount(draft.rows)),
              t("import.columns", { count: draft.columns.length }),
            ].join(" · ")}
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-line/12 px-2.5 py-1 text-caption text-muted-foreground">
          {common("sampleData")}
        </span>
      </header>

      <ol aria-label={t("import.steps.label")} className="mt-6 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4">
        {stepKeys.map((key, index) => {
          const done = index < currentStep;
          const current = index === currentStep;
          return (
            <li key={key} aria-current={current ? "step" : undefined} className="flex flex-col gap-2">
              <span aria-hidden className={cn("h-1.5 rounded-full", done || current ? "bg-brand" : "bg-line/8")} />
              <span
                className={cn(
                  "flex items-center gap-1.5 text-meta",
                  done || current ? "text-foreground" : "text-muted-foreground",
                  current && "font-semibold",
                )}
              >
                {done ? (
                  <Check className="size-3.5 shrink-0 text-success" aria-hidden />
                ) : (
                  <span aria-hidden>{number(index + 1)}</span>
                )}
                {t(`import.steps.${key}`)}
                {done ? <span className="sr-only"> {t("import.steps.done")}</span> : null}
              </span>
            </li>
          );
        })}
      </ol>

      <p className="mt-7 text-body text-foreground-secondary">
        {t("import.matchIntro")}{" "}
        <span className={needsConfirmation ? "text-warning" : "text-success"}>
          {needsConfirmation ? t("import.matchPending") : t("import.matchDone")}
        </span>
      </p>

      {/* Wide table: it scrolls sideways inside the panel on phones */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[34rem] text-meta">
          <thead>
            <tr className="text-caption text-muted-foreground">
              <th scope="col" className="pe-4 pb-2.5 text-start font-medium">{t("import.head.column")}</th>
              <th scope="col" className="pe-4 pb-2.5 text-start font-medium">{t("import.head.example")}</th>
              <th scope="col" className="pe-4 pb-2.5 text-start font-medium">{t("import.head.field")}</th>
              <th scope="col" className="pb-2.5 text-start font-medium">{t("import.head.match")}</th>
            </tr>
          </thead>
          <tbody>
            {draft.columns.map((column, index) => {
              const guessId = `${id}-guess-${index}`;
              return (
                <tr key={column.column} className="border-t border-line/6 align-top">
                  {/* <bdi>: the owner's own words keep their direction inside Arabic text */}
                  <th scope="row" className="py-3 pe-4 text-start font-medium text-foreground">
                    <bdi>{column.column}</bdi>
                  </th>
                  <td className="py-3 pe-4 text-muted-foreground">
                    <bdi>{column.example}</bdi>
                  </td>
                  <td className="py-3 pe-4">
                    {column.field ? (
                      <>
                        <span className="text-foreground">{t(`import.fields.${column.field}`)}</span>
                        {column.note ? (
                          <span className="mt-0.5 block text-caption text-muted-foreground">
                            {t(`import.notes.${column.note}`)}
                          </span>
                        ) : null}
                        {column.guess ? <Guess id={guessId} column={column} /> : null}
                      </>
                    ) : (
                      <span className="text-muted-foreground">{t("import.skip")}</span>
                    )}
                  </td>
                  <td className="py-3">
                    {column.match === "check" && !confirmed ? (
                      <button
                        type="button"
                        aria-describedby={guessId}
                        onClick={confirmMatch}
                        className={buttonVariants({ variant: "secondary", size: "sm" })}
                      >
                        {t("import.confirm")}
                      </button>
                    ) : (
                      <MatchStatus match={column.match} />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 border-t border-line/6 pt-6">
        <h3 className="text-ui font-semibold text-foreground">{t("import.checks.title", rowCount(draft.rows))}</h3>
        <ul className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          <CheckTile
            value={number(checks.ready)}
            label={t("import.checks.ready", { count: checks.ready })}
            tone="success"
          />
          <CheckTile
            value={number(checks.fixed.rows)}
            label={t("import.checks.fixed")}
            detail={formatList(checks.fixed.reasons.map((reason) => t(`import.reasons.${reason}`)), locale)}
            tone="info"
          />
          <CheckTile
            value={number(checks.needYou.rows)}
            label={t("import.checks.needYou")}
            detail={formatList(checks.needYou.reasons.map((reason) => t(`import.reasons.${reason}`)), locale)}
            tone="warning"
          />
          <CheckTile
            value={number(checks.duplicates)}
            label={t("import.checks.duplicates", { count: checks.duplicates })}
            tone={checks.duplicates > 0 ? "warning" : "muted"}
          />
        </ul>
        <p className="mt-4 rounded-lg bg-brand/8 px-4 py-3 text-meta text-foreground-secondary">
          {t("import.learned", {
            terms: formatList(
              draft.learnedTerms.map(({ term, meaning }) =>
                t("import.term", { term: formatLtr(term, locale), meaning: t(`import.meanings.${meaning}`) }),
              ),
              locale,
            ),
          })}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line/6 pt-6">
        {imported ? null : (
          <button
            ref={importButton}
            type="button"
            disabled={needsConfirmation}
            onClick={runImport}
            className={buttonVariants({ size: "sm" })}
          >
            {t("import.submit", rowCount(importable))}
          </button>
        )}
        {/* role="status": screen readers read it out when it changes. tabIndex: it gets
            the focus after importing, because the Import button disappears. */}
        <p ref={result} role="status" tabIndex={-1} className="text-meta text-muted-foreground">
          {imported ? (
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-2 text-ui text-success">
                <CircleCheck className="size-[18px] shrink-0" aria-hidden />
                {t("import.done", { ...rowCount(importable), table: t(`tables.${draft.table}`) })}
              </span>{" "}
              {t("import.waiting", rowCount(checks.needYou.rows))}
            </span>
          ) : needsConfirmation ? (
            t("import.confirmFirst")
          ) : (
            t("import.waiting", rowCount(checks.needYou.rows))
          )}
        </p>
      </div>
    </section>
  );
}

/** "“Ahmed F.” looks like Ahmed Fathy": the guess the owner is asked to confirm */
function Guess({ id, column }: { id: string; column: ImportColumn }) {
  const t = useTranslations("App.data.import");
  const people = useTranslations("Demo.people");
  const locale = useLocale();
  if (!column.guess) return null;

  return (
    <span id={id} className="mt-0.5 block text-caption text-warning">
      {t("looksLike", { value: formatLtr(column.example, locale), name: people(column.guess) })}
    </span>
  );
}

/** The Match column: matched by Apex, confirmed by the owner, or skipped */
function MatchStatus({ match }: { match: ImportColumn["match"] }) {
  const t = useTranslations("App.data.import.status");

  if (match === "skipped") return <span className="text-muted-foreground">{t("skipped")}</span>;
  return (
    <span className="inline-flex items-center gap-1.5 text-success">
      <Check className="size-3.5 shrink-0" aria-hidden />
      {/* a "check" column only shows a status once the owner confirmed it */}
      {match === "check" ? t("confirmed") : t("sure")}
    </span>
  );
}

// Full class names, so Tailwind can see them
const tileTones = {
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  muted: "text-muted-foreground",
};

/** One result of the first check: a big number, what it counts, and why (optional) */
function CheckTile({
  value,
  label,
  detail,
  tone,
}: {
  value: string;
  label: string;
  detail?: string;
  tone: keyof typeof tileTones;
}) {
  return (
    <li className="flex flex-col gap-1 rounded-lg border border-line/8 p-3.5">
      <span className={cn("font-display text-title-lg font-semibold", tileTones[tone])}>{value}</span>
      <span className="text-meta text-foreground-secondary">{label}</span>
      {detail ? <span className="text-caption text-muted-foreground">{detail}</span> : null}
    </li>
  );
}

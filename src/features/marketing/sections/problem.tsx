/**
 * Problem section — "Plenty of Numbers. Not Enough Answers."
 * Three rows: scattered data → unclear performance → uncertain next steps.
 * Each row: number, title, text, a "With Apex" answer, and a small picture.
 */
import { useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/layout/section";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { SectionHeader } from "@/components/layout/section-header";
import { sectionIds } from "@/config/site";
import { demoBusiness, revenueChange } from "@/data/demo-business";
import { formatCurrency, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

// The tool chips in row 01. `nudge` moves a chip up/down a little so they look scattered.
const tools = [
  { key: "sales", dot: "bg-brand", nudge: "md:translate-y-1" },
  { key: "inventory", dot: "bg-chart-new", nudge: "md:-translate-y-1.5" },
  { key: "payments", dot: "bg-success", nudge: "md:translate-y-0.5" },
  { key: "marketing", dot: "bg-info", nudge: "md:translate-y-1" },
  { key: "support", dot: "bg-muted-foreground", nudge: "md:-translate-y-0.5" },
  { key: "spreadsheets", dot: "bg-warning", nudge: "md:translate-y-1.5" },
] as const;

const questions = ["reorder", "promotion", "pricing"] as const;

export function Problem() {
  const t = useTranslations("Problem");
  const locale = useLocale();

  return (
    <Section id={sectionIds.problem}>
      <SectionHeader
        eyebrow={t("eyebrow")}
        title={
          <>
            <span className="block">{t("title")}</span>
            <span className="block text-muted-foreground">{t("titleMuted")}</span>
          </>
        }
        intro={t("intro")}
      />

      <ol className="mt-4 border-t border-line/10 md:mt-21">
        <ProblemRow
          number="01"
          title={t("items.scattered.title")}
          body={t("items.scattered.body")}
          withApex={t("withApex")}
          solution={t("items.scattered.solution")}
        >
          <ul className="flex max-w-[23.5rem] flex-wrap gap-3">
            {tools.map((tool) => (
              <li
                key={tool.key}
                className={cn(
                  "flex h-9 items-center gap-2 rounded-full border border-line/12 ps-[13px] pe-[17px] text-sm text-foreground-nav",
                  tool.nudge,
                )}
              >
                <span aria-hidden className={cn("size-1.5", tool.dot)} />
                {t(`items.scattered.tools.${tool.key}`)}
              </li>
            ))}
          </ul>
        </ProblemRow>

        <ProblemRow
          number="02"
          title={t("items.unclear.title")}
          body={t("items.unclear.body")}
          withApex={t("withApex")}
          solution={t("items.unclear.solution")}
        >
          <div className="flex flex-wrap items-end gap-x-[3.375rem] gap-y-3">
            <p className="text-number font-medium text-foreground">
              <AnimatedNumber value={formatCurrency(demoBusiness.revenue.current, locale)} />
            </p>
            <p className="mb-1.5 border-b border-dashed border-foreground-subtle pb-[3px] text-base/[1.2] text-muted-foreground">
              {t.rich("items.unclear.question", {
                change: formatPercent(revenueChange, locale, { signed: true }),
                negative: (chunks) => <span className="text-destructive">{chunks}</span>,
              })}
            </p>
          </div>
        </ProblemRow>

        <ProblemRow
          number="03"
          title={t("items.uncertain.title")}
          body={t("items.uncertain.body")}
          withApex={t("withApex")}
          solution={t("items.uncertain.solution")}
        >
          <ul className="flex flex-col gap-2.5">
            {questions.map((key) => (
              <li key={key} className="flex items-center gap-3 text-base/[1.2] text-foreground-nav">
                <span aria-hidden className="size-3.5 shrink-0 border border-foreground-subtle" />
                {t(`items.uncertain.questions.${key}`)}
              </li>
            ))}
          </ul>
        </ProblemRow>
      </ol>
    </Section>
  );
}

type ProblemRowProps = {
  number: string;
  title: string;
  body: string;
  withApex: string;
  solution: string;
  /** the small picture on the end side */
  children: React.ReactNode;
};

// Grid areas:   mobile → number+title on one line, then text, answer, picture
//               desktop → number | text column | picture
function ProblemRow({ number, title, body, withApex, solution, children }: ProblemRowProps) {
  return (
    <li
      className={cn(
        "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 border-b border-line/10 py-8",
        "[grid-template-areas:'num_title'_'body_body'_'apex_apex'_'visual_visual']",
        "md:grid-cols-[7.5rem_minmax(0,1fr)_minmax(0,33.4375rem)] md:gap-x-0 md:gap-y-0 md:py-9",
        "md:[grid-template-areas:'num_title_visual'_'num_body_visual'_'num_apex_visual']",
      )}
    >
      <span aria-hidden className="font-display text-title-lg font-medium text-foreground-subtle [grid-area:num] md:text-number">
        {number}
      </span>
      <h3 className="text-title font-semibold text-foreground [grid-area:title] md:text-title-lg">{title}</h3>
      <p className="max-w-[26rem] text-body text-muted-foreground [grid-area:body] md:mt-[11px] md:text-body-md">
        {body}
      </p>
      <p className="flex items-baseline gap-2.5 [grid-area:apex] md:mt-4">
        <span aria-hidden className="size-2 shrink-0 self-center bg-brand" />
        <span className="shrink-0 font-display text-label text-brand-soft ltr:uppercase rtl:tracking-normal">{withApex}</span>
        <span className="text-base/[1.25] font-medium text-foreground">{solution}</span>
      </p>
      <div className="mt-3 [grid-area:visual] md:mt-0">{children}</div>
    </li>
  );
}

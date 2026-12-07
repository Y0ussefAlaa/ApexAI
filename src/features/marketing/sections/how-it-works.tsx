/**
 * How it works — four steps: connect → understand → discover → act.
 * The line + square on top of each step shows progress (step 2 is "current").
 * The small result cards are dashboard pieces (StatCard) fed with demo data.
 */
import { useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { sectionIds } from "@/config/site";
import { demoBusiness, declineShare, revenueChange } from "@/data/demo-business";
import { StatCard, type StatProps } from "@/features/dashboard/components/stat";
import { formatCurrency, formatMonth, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

type StepState = "done" | "current" | "upcoming";

// Full class names per state (Tailwind needs to see them written out)
const stepStyles: Record<StepState, { line: string; square: string; number: string }> = {
  done: { line: "border-brand/45", square: "border-brand bg-background", number: "text-muted-foreground" },
  current: { line: "border-brand", square: "border-brand bg-brand", number: "text-brand-soft" },
  upcoming: { line: "border-line/12", square: "border-foreground-subtle bg-background", number: "text-muted-foreground" },
};

export function HowItWorks() {
  const t = useTranslations("HowItWorks");
  const product = useTranslations("Demo.products");
  const locale = useLocale();
  const { revenue, currentMonth, previousMonth, biggestDecliner, connectedSources, lapsedRegulars } = demoBusiness;

  const steps: { key: string; state: StepState; title: string; body: string; card: StatProps; highlighted?: boolean }[] = [
    {
      key: "connect",
      state: "done",
      title: t("steps.connect.title"),
      body: t("steps.connect.body"),
      card: {
        label: t("steps.connect.cardLabel"),
        value: t("steps.connect.cardValue", { count: connectedSources }),
        note: t("steps.connect.cardNote"),
      },
    },
    {
      key: "understand",
      state: "current",
      highlighted: true,
      title: t("steps.understand.title"),
      body: t("steps.understand.body"),
      card: {
        label: t("steps.understand.cardLabel", { month: formatMonth(currentMonth, locale) }),
        value: formatCurrency(revenue.current, locale),
        note: t("steps.understand.cardNote", {
          change: formatPercent(revenueChange, locale, { signed: true, digits: 1 }),
          month: formatMonth(previousMonth, locale),
        }),
        noteTone: "negative",
      },
    },
    {
      key: "discover",
      state: "upcoming",
      title: t("steps.discover.title"),
      body: t("steps.discover.body"),
      card: {
        label: t("steps.discover.cardLabel"),
        value: product(biggestDecliner),
        note: t("steps.discover.cardNote", { share: formatPercent(declineShare, locale) }),
        noteTone: "negative",
      },
    },
    {
      key: "act",
      state: "upcoming",
      title: t("steps.act.title"),
      body: t("steps.act.body"),
      card: {
        label: t("steps.act.cardLabel"),
        value: t("steps.act.cardValue", { product: product(biggestDecliner) }),
        note: t("steps.act.cardNote", { count: lapsedRegulars }),
        noteTone: "warning",
      },
    },
  ];

  return (
    <Section id={sectionIds.howItWorks}>
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-40 lg:grid-cols-4">
        {steps.map((step, index) => {
          const style = stepStyles[step.state];
          return (
            <li
              key={step.key}
              aria-current={step.state === "current" ? "step" : undefined}
              className={cn("relative flex flex-col border-t-2 pt-10", style.line)}
            >
              <span aria-hidden className={cn("absolute -top-[9px] -start-0.5 size-[17px] border", style.square)} />
              <p className={cn("font-display text-ui font-semibold", style.number)}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-[13px] text-title font-semibold text-foreground">{step.title}</h3>
              <p className="mt-[15px] max-w-[15rem] text-body text-muted-foreground">{step.body}</p>
              <StatCard {...step.card} highlighted={step.highlighted} className="mt-[21px] max-w-[16.125rem]" />
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

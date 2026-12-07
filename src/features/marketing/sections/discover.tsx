/**
 * Discover — "See What's Really Moving Your Sales."
 * A 2×2 dashboard preview (revenue, products, customers, opportunities) built
 * from features/dashboard components and the demo data.
 */
import { useLocale, useTranslations } from "next-intl";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { sectionIds } from "@/config/site";
import {
  demoBusiness,
  peakMonthlyRevenue,
  revenueChange,
  topProductRevenue,
} from "@/data/demo-business";
import { CustomerMix } from "@/features/dashboard/components/customer-mix";
import { DashboardCard } from "@/features/dashboard/components/dashboard-card";
import { InsightList } from "@/features/dashboard/components/insight-list";
import { ProductPerformance } from "@/features/dashboard/components/product-performance";
import { RevenueChart } from "@/features/dashboard/components/revenue-chart";
import { formatCurrency, formatMonth, formatMultiple, formatPercent } from "@/lib/format";
import { CHART_REPLAY_MS } from "@/lib/motion";

export function Discover() {
  const t = useTranslations("Discover");
  const common = useTranslations("Common");
  const product = useTranslations("Demo.products");
  const locale = useLocale();
  const { revenue, products, currentMonth, previousMonth, biggestDecliner, returningShareByWeek, insights } =
    demoBusiness;
  const lastIndex = revenue.monthly.length - 1;

  return (
    <Section id={sectionIds.features}>
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <p className="mt-6 text-end font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal lg:mt-12">
        {common("sampleData")}
      </p>

      {/* 1px lines between the cards come from the gap showing the background */}
      <div className="mt-3 grid gap-px border border-line/10 bg-line/10 lg:grid-cols-3">
        <DashboardCard
          className="lg:col-span-2"
          title={t("revenue.title")}
          description={t("revenue.body")}
          aside={
            <div className="shrink-0 text-end">
              <p className="text-caption text-muted-foreground">
                {t("revenue.compare", {
                  current: formatMonth(currentMonth, locale, "short"),
                  previous: formatMonth(previousMonth, locale, "short"),
                })}
              </p>
              <p className="mt-[3px] text-title font-medium text-destructive">
                <AnimatedNumber value={formatPercent(revenueChange, locale, { signed: true, digits: 1 })} />
              </p>
            </div>
          }
        >
          <RevenueChart
            className="mt-6"
            replayEvery={CHART_REPLAY_MS}
            label={t("revenue.chartLabel")}
            bars={revenue.monthly.map((m, i) => ({
              key: m.month.toISOString(),
              label: formatMonth(m.month, locale, "short"),
              value: formatCurrency(m.value, locale, { compact: true }),
              ratio: m.value / peakMonthlyRevenue,
              tone: i === lastIndex ? "negative" : i === lastIndex - 1 ? "highlight" : "default",
            }))}
          />
        </DashboardCard>

        <DashboardCard
          title={t("sales.title")}
          description={t("sales.body", { month: formatMonth(currentMonth, locale) })}
        >
          <ProductPerformance
            className="mt-8 lg:mt-auto lg:pt-8"
            replayEvery={CHART_REPLAY_MS}
            rows={products.map((p) => ({
              key: p.id,
              label: t("sales.row", { product: product(p.id), revenue: formatCurrency(p.revenue, locale, { compact: true }) }),
              change: formatPercent(p.change, locale, { signed: true, digits: 1 }),
              ratio: p.revenue / topProductRevenue,
              tone: p.id === biggestDecliner ? "negative" : p.revenue === topProductRevenue ? "primary" : "primary-soft",
            }))}
          />
        </DashboardCard>

        <DashboardCard title={t("customers.title")} description={t("customers.body")}>
          <CustomerMix
            className="mt-8 lg:mt-11"
            replayEvery={CHART_REPLAY_MS}
            returningLabel={t("customers.returning")}
            newLabel={t("customers.new")}
            rows={returningShareByWeek.map((share, i) => ({
              key: `week-${i + 1}`,
              label: t("customers.week", { week: i + 1 }),
              share,
              shareText: formatPercent(share, locale),
            }))}
          />
        </DashboardCard>

        <DashboardCard className="lg:col-span-2" title={t("opportunities.title")} description={t("opportunities.body")}>
          <InsightList
            className="mt-5"
            items={[
              {
                key: "refunds",
                tone: "warning",
                tag: t("opportunities.tags.attention"),
                text: t("opportunities.refunds", {
                  product: product(insights.refundProduct),
                  change: formatPercent(Math.abs(insights.refundProductChange), locale, { digits: 1 }),
                }),
              },
              {
                key: "weekend",
                tone: "info",
                tag: t("opportunities.tags.opportunity"),
                text: t("opportunities.weekend", { gap: formatPercent(Math.abs(insights.weekendGap), locale) }),
              },
              {
                key: "returning",
                tone: "success",
                tag: t("opportunities.tags.strength"),
                text: t("opportunities.returning", { multiple: formatMultiple(insights.returningSpendMultiple, locale) }),
              },
            ]}
          />
        </DashboardCard>
      </div>
    </Section>
  );
}

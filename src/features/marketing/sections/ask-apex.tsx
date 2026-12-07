/**
 * Ask Apex — the AI agent section.
 * Start side: eyebrow, title, intro. End side: a sample chat built from the
 * same components the real chat screen will use (features/agent, features/dashboard).
 */
import { useLocale, useTranslations } from "next-intl";
import { CornerMarks } from "@/components/layout/corner-marks";
import { DisplayHeading } from "@/components/layout/display-heading";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Section } from "@/components/layout/section";
import { sectionIds } from "@/config/site";
import { declineShare, declinerLoss, demoBusiness, droppedWeeks, revenueChange } from "@/data/demo-business";
import { AgentMessage } from "@/features/agent/components/agent-message";
import { AgentPanel } from "@/features/agent/components/agent-panel";
import { ChatComposer } from "@/features/agent/components/chat-composer";
import { SuggestedQuestions } from "@/features/agent/components/suggested-questions";
import { UserMessage } from "@/features/agent/components/user-message";
import { MiniBarChart } from "@/features/dashboard/components/mini-bar-chart";
import { Stat } from "@/features/dashboard/components/stat";
import { formatCurrency, formatList, formatNumber, formatPercent } from "@/lib/format";
import { CHART_REPLAY_MS } from "@/lib/motion";

export function AskApex() {
  const t = useTranslations("AskApex");
  const product = useTranslations("Demo.products");
  const locale = useLocale();
  const { revenue, biggestDecliner, weeklyOrders } = demoBusiness;
  const maxOrders = Math.max(...weeklyOrders);

  return (
    <Section id={sectionIds.aiAgent}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_40.4375rem] lg:gap-20">
        {/* start side: text */}
        <div className="flex flex-col gap-4 lg:gap-0">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <DisplayHeading size="compact" className="lg:mt-[19px] lg:max-w-[29.5rem]">
            {t("title")}
          </DisplayHeading>
          <p className="text-body text-muted-foreground lg:mt-26 lg:max-w-[28.125rem] lg:text-body-lg">{t("intro")}</p>
        </div>

        {/* end side: sample conversation */}
        <div className="relative">
          <CornerMarks className="hidden lg:block" />
          <AgentPanel title={t("panelTitle")} label={t("panelLabel")} className="max-lg:rounded-2xl">
            <UserMessage>{t("question")}</UserMessage>

            <AgentMessage
              className="mt-[23px]"
              text={t("answer", {
                change: formatPercent(Math.abs(revenueChange), locale),
                product: product(biggestDecliner),
              })}
            >
              {/* numbers behind the answer: two stats + weekly orders, separated by 1px lines */}
              <div className="grid grid-cols-2 gap-px border border-line/8 bg-line/8">
                <Stat
                  size="lg"
                  className="bg-card p-4"
                  label={t("revenue")}
                  value={formatCurrency(revenue.current, locale)}
                  note={
                    <span className="flex flex-wrap gap-x-2.5">
                      <span className="text-destructive">
                        {formatPercent(revenueChange, locale, { signed: true, digits: 1 })}
                      </span>
                      <span>{t("comparedTo", { value: formatCurrency(revenue.previous, locale) })}</span>
                    </span>
                  }
                />
                <Stat
                  size="lg"
                  className="bg-card p-4"
                  label={product(biggestDecliner)}
                  value={formatCurrency(-declinerLoss, locale, { signed: true })}
                  valueTone="negative"
                  note={t("declineShare", { share: formatPercent(declineShare, locale) })}
                />
                <div className="col-span-2 bg-card p-4">
                  <p className="text-caption text-muted-foreground">{t("weeklyOrders")}</p>
                  <MiniBarChart
                    className="mt-3"
                    replayEvery={CHART_REPLAY_MS}
                    label={`${t("weeklyOrders")}: ${formatList(weeklyOrders.map((n) => formatNumber(n, locale)), locale)}`}
                    bars={weeklyOrders.map((orders, week) => ({
                      key: `week-${week + 1}`,
                      ratio: orders / maxOrders,
                      tone: droppedWeeks[week] ? "negative" : "neutral",
                    }))}
                  />
                </div>
              </div>
            </AgentMessage>

            <SuggestedQuestions
              className="mt-5"
              label={t("followUpsLabel")}
              questions={[
                { key: "stoppedBuying", text: t("followUps.stoppedBuying", { product: product(biggestDecliner) }) },
                { key: "seasonal", text: t("followUps.seasonal") },
                { key: "recover", text: t("followUps.recover") },
              ]}
            />

            <ChatComposer className="mt-6" placeholder={t("inputPlaceholder")} />
          </AgentPanel>
        </div>
      </div>
    </Section>
  );
}

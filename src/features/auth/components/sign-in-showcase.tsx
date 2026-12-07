/**
 * <SignInShowcase> — the brand panel next to the sign in form:
 * the hero headline, a short sample conversation with Apex, and the data sources.
 * Reuses the landing's texts and the chat pieces from features/agent.
 */
import { useLocale, useTranslations } from "next-intl";
import { DisplayHeading } from "@/components/layout/display-heading";
import { dataSources } from "@/config/data-sources";
import { demoBusiness, revenueChange } from "@/data/demo-business";
import { AgentMessage } from "@/features/agent/components/agent-message";
import { AgentPanel } from "@/features/agent/components/agent-panel";
import { UserMessage } from "@/features/agent/components/user-message";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export function SignInShowcase() {
  const hero = useTranslations("Hero");
  const ask = useTranslations("AskApex");
  const product = useTranslations("Demo.products");
  const locale = useLocale();

  return (
    <>
      <div className="flex flex-col items-start gap-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-brand-soft/28 bg-brand/8 px-3.5 py-[7px] font-display text-sm leading-[17px] font-medium text-brand-foreground">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
          <span className="ltr:uppercase">{hero("badge")}</span>
          <span aria-hidden>·</span>
          <span className="ltr:uppercase">{hero("badgeLanguages")}</span>
        </p>
        <DisplayHeading size="form">
          <span className="block">{hero("titleLine1")}</span>
          {/* Gradient text; in Arabic the gradient runs the other way */}
          <span className="block bg-linear-to-r from-gradient-from via-gradient-via via-45% to-gradient-to bg-clip-text text-transparent rtl:bg-linear-to-l">
            {hero("titleLine2")}
          </span>
        </DisplayHeading>
      </div>

      <AgentPanel title={ask("panelTitle")} label={ask("panelLabel")} className="max-w-[35rem] rounded-xl">
        <UserMessage>{ask("question")}</UserMessage>
        <AgentMessage
          className="mt-5"
          text={ask("answer", {
            change: formatPercent(Math.abs(revenueChange), locale),
            product: product(demoBusiness.biggestDecliner),
          })}
        />
      </AgentPanel>

      <DataSourceChips />
    </>
  );
}

/** "Works with the data you already have" + Excel / CSV / Google Sheets */
function DataSourceChips() {
  const t = useTranslations("DataSources");
  const sources = useTranslations("Sources");

  return (
    <div className="flex flex-col gap-3">
      <p className="font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal">{t("label")}</p>
      <ul className="flex flex-wrap gap-2.5">
        {dataSources.map((source) => (
          <li
            key={source.key}
            className="flex h-9 items-center gap-2 rounded-full border border-line/12 bg-line/2 px-3.5 text-meta font-medium text-foreground-secondary"
          >
            <span aria-hidden className={cn("size-2 rounded-[2px]", source.dot)} />
            {sources(source.key)}
          </li>
        ))}
      </ul>
    </div>
  );
}

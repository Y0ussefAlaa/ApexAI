/**
 * Data sources strip — "Works with the data you already have":
 * chips for Excel, CSV and Google Sheets (list in src/config/data-sources.ts).
 */
import { useTranslations } from "next-intl";
import { Section } from "@/components/layout/section";
import { dataSources } from "@/config/data-sources";
import { cn } from "@/lib/utils";

const chip = "flex h-11 items-center gap-2.5 rounded-full border border-line/12 px-[19px] text-ui/5 font-medium";

export function DataSources() {
  const t = useTranslations("DataSources");
  const sources = useTranslations("Sources");

  return (
    <Section className="py-14 md:py-16">
      <p className="text-center font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal">
        {t("label")}
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-3">
        {dataSources.map((source) => (
          <li key={source.key} className={cn(chip, "bg-line/2 text-foreground-secondary")}>
            <span aria-hidden className={cn("size-2 rounded-[2px]", source.dot)} />
            {sources(source.key)}
          </li>
        ))}
        <li className={cn(chip, "text-muted-foreground")}>
          <span aria-hidden className="size-2 rounded-[2px] bg-foreground-subtle" />
          {t("more")}
        </li>
      </ul>
    </Section>
  );
}

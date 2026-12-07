/**
 * Who it's for — four kinds of business, each with an example question.
 */
import { useTranslations } from "next-intl";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { sectionIds } from "@/config/site";
import { cn } from "@/lib/utils";

const segments = [
  { key: "retail", accent: "bg-brand" },
  { key: "cafes", accent: "bg-info" },
  { key: "online", accent: "bg-success" },
  { key: "wholesale", accent: "bg-warning" },
] as const;

export function WhoItsFor() {
  const t = useTranslations("WhoItsFor");

  return (
    <Section id={sectionIds.whoItsFor}>
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-21 lg:grid-cols-4 lg:gap-4">
        {segments.map(({ key, accent }) => (
          <li
            key={key}
            className="flex flex-col justify-between gap-8 rounded-2xl border border-line/8 bg-line/2 p-7 lg:min-h-[18.75rem]"
          >
            <div className="flex flex-col gap-3.5">
              <span aria-hidden className={cn("size-2.5 rounded-[2px]", accent)} />
              <h3 className="text-title font-semibold text-foreground">{t(`segments.${key}.title`)}</h3>
              <p className="text-body text-muted-foreground">{t(`segments.${key}.body`)}</p>
            </div>
            <p className="rounded-lg border border-line/10 px-3.5 py-3 text-sm/5 text-foreground-secondary">
              {t(`segments.${key}.question`)}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

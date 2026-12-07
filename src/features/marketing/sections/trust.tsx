/**
 * Trust & security — four promises about the user's data.
 * ⚠ Confirm each promise with the backend team before launch
 *   (copy lives in messages/*.json → "Trust").
 */
import { useTranslations } from "next-intl";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { sectionIds } from "@/config/site";

const items = ["encrypted", "readOnly", "verifiable", "control"] as const;

export function Trust() {
  const t = useTranslations("Trust");

  return (
    <Section id={sectionIds.trust}>
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")} />

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-21 lg:grid-cols-4">
        {items.map((key) => (
          <li key={key}>
            {/* square + line */}
            <div aria-hidden className="relative h-2.5">
              <span className="absolute inset-x-0 top-[5px] h-px bg-line/10" />
              <span className="absolute start-0 top-0 size-2.5 bg-brand" />
            </div>
            <h3 className="mt-10.5 text-title font-semibold text-foreground">{t(`items.${key}.title`)}</h3>
            <p className="mt-4 text-body text-muted-foreground">{t(`items.${key}.body`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

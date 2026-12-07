/**
 * FAQ — title on the start side, questions on the end side.
 * Uses native <details>/<summary>: works without JavaScript, keyboard and
 * screen-reader friendly. name="faq" keeps only one answer open at a time.
 */
import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { DisplayHeading } from "@/components/layout/display-heading";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Section } from "@/components/layout/section";
import { sectionIds, siteConfig } from "@/config/site";

// Questions shown on the page, in order.
// "pricing" and "export" are in messages/*.json but hidden until their answers are confirmed:
// write the answers, then add the keys here.
const visibleQuestions = ["arabic", "data", "accuracy", "security"] as const;

export function Faq() {
  const t = useTranslations("Faq");

  return (
    <Section id={sectionIds.faq}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_37.5rem] lg:gap-16">
        <div className="flex flex-col gap-4 md:gap-3.5">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <DisplayHeading className="lg:max-w-[30rem]">{t("title")}</DisplayHeading>
          <p className="text-body text-muted-foreground md:mt-2.5 lg:text-body-lg">
            {t.rich("intro", {
              link: (chunks) => (
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  {chunks}
                </a>
              ),
            })}
          </p>
        </div>

        <div className="border-t border-line/8 lg:mt-[13px]">
          {visibleQuestions.map((key, index) => (
            <details key={key} name="faq" open={index === 0} className="group border-b border-line/8">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] text-lg/[26px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                {t(`items.${key}.question`)}
                <Plus aria-hidden className="size-5 shrink-0 text-muted-foreground group-open:hidden" />
                <Minus aria-hidden className="hidden size-5 shrink-0 text-brand-soft group-open:block" />
              </summary>
              <p className="-mt-2.5 pb-[22px] text-body text-muted-foreground">{t(`items.${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

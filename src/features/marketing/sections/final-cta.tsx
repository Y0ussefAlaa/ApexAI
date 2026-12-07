/**
 * Final call to action — "Your Data Has More to Tell."
 * A framed box with corner marks and a purple glow rising from the bottom.
 */
import { useTranslations } from "next-intl";
import { ArrowRight, Play } from "lucide-react";
import { CornerMarks } from "@/components/layout/corner-marks";
import { DisplayHeading } from "@/components/layout/display-heading";
import { Section } from "@/components/layout/section";
import { buttonVariants } from "@/components/ui/button";
import { routes, sectionIds } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function FinalCta() {
  const t = useTranslations("Cta");
  const common = useTranslations("Common");

  return (
    <Section className="max-md:py-10">
      <div className="relative">
        <CornerMarks />
        <div className="flex flex-col items-center border border-line/10 bg-surface-sunken bg-cta-glow px-5 py-12 text-center md:px-10 md:py-32">
          <DisplayHeading size="cta" className="max-w-[40.25rem]">
            {t("title")}
          </DisplayHeading>
          <p className="mt-6 max-w-[32rem] text-body text-foreground-nav md:mt-34 md:text-[1.1875rem]/[1.6]">
            {t("body")}
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:mt-8.5">
            <Link href={routes.signUp} className={buttonVariants()}>
              {common("getStarted")}
              <ArrowRight className="rtl:rotate-180" />
            </Link>
            <a
              href={`#${sectionIds.walkthrough}`}
              className={cn(buttonVariants({ variant: "secondary" }), "max-sm:border-transparent")}
            >
              <Play className="fill-current" />
              {common("watchDemo")}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

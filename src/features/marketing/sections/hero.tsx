import { useTranslations } from "next-intl";
import { ArrowRight, Play } from "lucide-react";
import { CornerMarks } from "@/components/layout/corner-marks";
import { DisplayHeading } from "@/components/layout/display-heading";
import { buttonVariants } from "@/components/ui/button";
import { routes, sectionIds } from "@/config/site";
import { Link } from "@/i18n/navigation";

/**
 * Hero — badge, two-line headline (second line in gradient), subtitle, two buttons.
 * Reference section: server component, text from messages/*.json,
 * design tokens only, direction-neutral classes (ps/pe/start/end).
 */
export function Hero() {
  const t = useTranslations("Hero");
  const common = useTranslations("Common");

  return (
    <section className="relative px-5 md:px-10">
      {/* Glow behind the headline. Centering is the same in both directions,
          so left-1/2 + translate is fine here (no start/end needed). */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-25rem] left-1/2 h-[81.25rem] w-[100rem] -translate-x-1/2 bg-hero-glow"
      />

      <div className="relative flex flex-col items-center pt-16 pb-20 text-center md:pt-26 md:pb-30">
        <CornerMarks />

        {/* <p className="inline-flex items-center gap-2 rounded-full border border-brand-soft/28 bg-brand/8 px-3.5 py-[7px] font-display text-sm leading-[17px] font-medium text-brand-foreground">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
          <span className="ltr:uppercase">{t("badge")}</span>
          <span aria-hidden>·</span>
          <span className="ltr:uppercase">{t("badgeLanguages")}</span>
        </p> */}

        <DisplayHeading as="h1" size="hero" className="mt-6.5">
          <span className="block">{t("titleLine1")}</span>
          {/* Gradient text; in Arabic the gradient runs the other way */}
          <span className="block bg-linear-to-r from-gradient-from via-gradient-via via-45% to-gradient-to bg-clip-text text-transparent rtl:bg-linear-to-l">
            {t("titleLine2")}
          </span>
        </DisplayHeading>

        <p className="mt-6 max-w-[37.5rem] text-body-lg text-muted-foreground md:mt-9 md:text-body-xl">
          {t("subtitle")}
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href={routes.signUp} className={buttonVariants()}>
            {common("getStarted")}
            {/* Arrows point the reading direction, so they flip in Arabic */}
            <ArrowRight className="rtl:rotate-180" />
          </Link>
          <a href={`#${sectionIds.walkthrough}`} className={buttonVariants({ variant: "secondary" })}>
            {/* Media icons (play) are NOT flipped in Arabic */}
            <Play />
            {common("watchDemo")}
          </a>
        </div>
      </div>
    </section>
  );
}

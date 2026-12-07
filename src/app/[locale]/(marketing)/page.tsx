/**
 * The landing page: just the sections, in order.
 * Each section lives in src/features/marketing/sections/.
 * Some are switched off for now: see `hiddenSections` in src/config/site.ts.
 */
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { isSectionShown } from "@/config/site";
import { AskApex } from "@/features/marketing/sections/ask-apex";
import { DataSources } from "@/features/marketing/sections/data-sources";
import { Discover } from "@/features/marketing/sections/discover";
import { Faq } from "@/features/marketing/sections/faq";
import { FinalCta } from "@/features/marketing/sections/final-cta";
import { Hero } from "@/features/marketing/sections/hero";
import { HowItWorks } from "@/features/marketing/sections/how-it-works";
import { Problem } from "@/features/marketing/sections/problem";
import { Trust } from "@/features/marketing/sections/trust";
import { Walkthrough } from "@/features/marketing/sections/walkthrough";
import { WhoItsFor } from "@/features/marketing/sections/who-its-for";
import { routing } from "@/i18n/routing";

// This page's address in each language, so search engines link EN ↔ AR.
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    // Note: don't set `openGraph` here — a page-level openGraph replaces the whole
    // one from the layout (title, image…), it doesn't merge.
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Walkthrough />
      <DataSources />
      <Problem />
      <HowItWorks />
      <AskApex />
      <Discover />
      {isSectionShown("whoItsFor") && <WhoItsFor />}
      {isSectionShown("trust") && <Trust />}
      {isSectionShown("faq") && <Faq />}
      <FinalCta />
    </>
  );
}

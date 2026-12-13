/**
 * Root layout for every page (both languages).
 * Sets <html lang dir>, the saved light/dark theme, loads the fonts and global CSS, shares translations
 * with client components, and the site-wide SEO defaults.
 */
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { localeDirection, routing } from "@/i18n/routing";
import { ThemeScript } from "@/components/layout/theme-script";
import { DEFAULT_THEME_PREFERENCE } from "@/lib/theme";
import { barlow, barlowCondensed, notoSansArabic } from "../fonts/fonts";
import "../globals.css";

// Required with cacheComponents: every root param needs at least one value.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("Metadata");
  const shareImage = `/og/og-${locale}.png`; // public/og/og-en.png, og-ar.png

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("title"), template: "%s · Apex" },
    description: t("description"),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: t("title"),
      description: t("description"),
      locale: locale === "ar" ? "ar_AR" : "en_US",
      images: [{ url: shareImage, width: 1200, height: 630, alt: t("title") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [shareImage],
    },
  };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      // Tells Next.js the smooth scrolling in globals.css is intentional
      data-scroll-behavior="smooth"
      className={`${barlow.variable} ${barlowCondensed.variable} ${notoSansArabic.variable}`}
      // Default theme choice; the theme script below swaps it (and may add data-theme="light")
      // for the visitor's saved one before React loads, hence suppressHydrationWarning
      data-theme-preference={DEFAULT_THEME_PREFERENCE}
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved light/dark choice before the first paint (no flash) */}
        <ThemeScript />
      </head>
      <body className="min-h-dvh">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}

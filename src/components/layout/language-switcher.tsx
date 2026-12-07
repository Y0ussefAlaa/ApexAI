"use client";

/**
 * EN | AR switch (client component). Keeps the visitor on the same page
 * and only swaps the language in the URL.
 */
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("LocaleSwitcher");

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn("flex items-center gap-0.5 rounded-lg border border-line/12 p-[3px]", className)}
    >
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          lang={l}
          hrefLang={l}
          aria-label={t(`names.${l}`)}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "grid h-7 w-[38px] place-items-center rounded-[7px] text-meta font-semibold tracking-[0.5px] transition-colors",
            l === locale ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {t(l)}
        </Link>
      ))}
    </div>
  );
}

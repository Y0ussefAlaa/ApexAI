/**
 * <SkipLink> — "Skip to content": the first thing keyboard users reach on every page.
 * Hidden until it gets focus; jumps to the page's <main id="main">.
 * Used by the three layouts: (marketing), (auth) and (app).
 */
import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("Nav");

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      {t("skipToContent")}
    </a>
  );
}

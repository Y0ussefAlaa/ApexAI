/**
 * Localized 404 page ("This page doesn't exist") with a link back home.
 * Shown for unknown URLs like /en/xyz (see [...rest]/page.tsx).
 */
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="font-display text-h2-mobile font-semibold text-brand-soft md:text-h2">404</p>
        <h1 className="mt-4 text-title text-foreground">{t("title")}</h1>
        <Link href="/" className={buttonVariants({ variant: "secondary", className: "mt-8" })}>
          {t("backHome")}
        </Link>
      </div>
    </main>
  );
}

/**
 * <AuthShell> — the two-column frame of the sign in / sign up pages.
 * Start side: logo, theme + language switches, "Back to site", the form, footer.
 * End side (desktop only): a framed brand panel with a soft purple glow.
 */
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { CornerMarks } from "@/components/layout/corner-marks";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeMenu } from "@/components/layout/theme-menu";
import { legalNav, routes } from "@/config/site";
import { Link } from "@/i18n/navigation";

type AuthShellProps = {
  /** what the brand panel shows (sign in: a sample answer, sign up: the steps) */
  panel: React.ReactNode;
  /** where the panel's glow comes from */
  glow?: "top" | "bottom";
  children: React.ReactNode;
};

// Full class names, so Tailwind can see them
const glows = {
  top: "bg-auth-glow",
  bottom: "bg-cta-glow",
};

export function AuthShell({ panel, glow = "top", children }: AuthShellProps) {
  const t = useTranslations("Auth");
  const nav = useTranslations("Nav");
  const footer = useTranslations("Footer");

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col gap-10 px-5 py-6 md:px-14 md:py-7">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link href={routes.home} aria-label={nav("home")} className="rounded-md">
            <Logo />
          </Link>
          <div className="flex items-center gap-4">
            <ThemeMenu />
            <LanguageSwitcher />
            <Link
              href={routes.home}
              className="hidden items-center gap-1.5 rounded-md text-ui text-foreground-nav transition-colors hover:text-foreground sm:inline-flex"
            >
              {/* Arrows point the reading direction, so they flip in Arabic */}
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
              {t("backToSite")}
            </Link>
          </div>
        </header>

        <main id="main" className="flex flex-1 items-center justify-center">
          {children}
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 text-meta text-foreground-subtle">
          <p>{footer("rights")}</p>
          <nav aria-label={t("legal")} className="flex gap-4">
            {legalNav.map((item) => (
              <Link key={item.key} href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
                {footer(item.key)}
              </Link>
            ))}
          </nav>
        </footer>
      </div>

      {/* Brand panel: decoration and examples only, so phones skip it */}
      <aside className="hidden p-5 lg:flex">
        {/* No cn() here: tailwind-merge would treat the glow (a background image)
            as a second background color and drop bg-surface-sunken. */}
        <div
          className={`relative flex flex-1 flex-col justify-between gap-10 border border-line/8 bg-surface-sunken p-14 ${glows[glow]}`}
        >
          <CornerMarks />
          {panel}
        </div>
      </aside>
    </div>
  );
}

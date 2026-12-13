/**
 * Sticky site header: logo, section links, theme + language switches, Sign in, Get started.
 * Server component; only the switches and mobile menu run in the browser.
 */
import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, routes } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeMenu } from "@/components/layout/theme-menu";
import { MobileMenu } from "./mobile-menu";

// Server component. Only the small interactive pieces (language switcher,
// mobile menu) are client components.
export function SiteHeader() {
  const t = useTranslations("Nav");
  const common = useTranslations("Common");

  return (
    <header className="sticky top-0 z-50">
      {/* The blur sits on its own layer: a backdrop-filter on <header> itself
          would trap the fixed mobile menu inside the 73px header box. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/60 backdrop-blur-[14px]" />
      {/* Same 1280px column as <main>.
          73px = 72px content + 1px bottom line (the mobile menu opens right below it). */}
      <div className="mx-auto flex h-[73px] max-w-[80rem] items-center justify-between gap-6 border-b border-line/6 px-5 md:px-10">
        <Link href={routes.home} aria-label={t("home")} className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label={t("primary")} className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.key}
              href={{ pathname: routes.home, hash: item.hash }}
              className="rounded-md px-3.5 py-2 text-ui font-medium text-foreground-nav transition-colors hover:text-foreground"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeMenu className="hidden sm:block" />
          <LanguageSwitcher className="hidden sm:flex" />
          <Link
            href={routes.signIn}
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "hidden sm:inline-flex")}
          >
            {common("signIn")}
          </Link>
          <Link href={routes.signUp} className={buttonVariants({ size: "sm" })}>
            {common("getStarted")}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

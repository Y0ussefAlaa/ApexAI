/**
 * <AppShell> — the frame of every logged-in page.
 * Desktop (lg and up): the sidebar on the start side stays in place while the page scrolls.
 * Phones and tablets: a top bar with the logo and ☰, which opens the same sidebar as a menu.
 */
import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/logo";
import { routes } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { AppSidebar } from "./app-sidebar";
import { MobileNav } from "./mobile-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations("App.nav");

  return (
    <div className="lg:flex">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-line/6 bg-background px-5 lg:hidden">
        <Link href={routes.dashboard} aria-label={t("home")} className="rounded-md">
          <Logo />
        </Link>
        <MobileNav>
          <AppSidebar />
        </MobileNav>
      </header>

      <aside className="sticky top-0 hidden h-dvh w-62 shrink-0 self-start border-e border-line/6 bg-surface-sunken lg:block">
        <AppSidebar />
      </aside>

      <main id="main" className="min-w-0 flex-1 px-5 py-7 md:px-10 md:py-9">
        {/* Same 1280px limit as the public site, so pages don't stretch on very wide screens */}
        <div className="mx-auto max-w-[80rem]">{children}</div>
      </main>
    </div>
  );
}

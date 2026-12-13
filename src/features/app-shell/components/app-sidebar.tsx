/**
 * <AppSidebar> — what the app sidebar shows, top to bottom: the logo, the business,
 * the daily pages (Overview … Activity log), the workspace pages (Data, Team & roles),
 * the language + theme switches, and the signed-in person with "Sign out".
 * <AppShell> renders it twice: in the desktop sidebar and in the phone menu.
 * Server component; only the links (current page) and the switches run in the browser.
 */
import { useTranslations } from "next-intl";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { appNav, routes, workspaceNav } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { appNavIcons } from "./nav-icons";
import { SidebarNavLink } from "./sidebar-nav-link";

export function AppSidebar() {
  const t = useTranslations("App");
  const nav = useTranslations("Nav");
  const common = useTranslations("Common");
  // TODO(backend): the signed-in person and their business come from the API. Sample for now.
  const account = useTranslations("Demo.account");

  return (
    <div className="flex h-full flex-col gap-6 overflow-y-auto px-3.5 py-5">
      <Link href={routes.dashboard} aria-label={t("nav.home")} className="self-start rounded-md px-2.5 py-1">
        <Logo />
      </Link>

      {/* The business */}
      <div className="flex items-center gap-2.5 rounded-lg border border-line/8 bg-card p-2.5">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-caption font-semibold text-brand-foreground"
        >
          {account("businessInitials")}
        </span>
        <div className="min-w-0">
          <p className="text-ui font-semibold text-foreground">{account("business")}</p>
          <p className="mt-1 text-caption text-muted-foreground">{common("sampleData")}</p>
        </div>
      </div>

      <nav aria-label={nav("primary")} className="flex flex-col gap-0.5">
        {appNav.map((item) => {
          const Icon = appNavIcons[item.key];
          return (
            <SidebarNavLink key={item.key} href={item.href} icon={<Icon />}>
              {t(`${item.key}.title`)}
            </SidebarNavLink>
          );
        })}
      </nav>

      <nav aria-label={t("nav.workspace")} className="flex flex-col gap-0.5">
        {/* The group name you see; screen readers already get it from aria-label */}
        <p aria-hidden className="mb-1.5 px-3 font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal">
          {t("nav.workspace")}
        </p>
        {workspaceNav.map((item) => {
          const Icon = appNavIcons[item.key];
          return (
            <SidebarNavLink key={item.key} href={item.href} icon={<Icon />}>
              {t(`${item.key}.title`)}
            </SidebarNavLink>
          );
        })}
      </nav>

      {/* Pushed to the bottom */}
      <div className="mt-auto flex flex-col gap-4">
        <div className="ms-2.5 flex items-center gap-2.5">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
        <div className="flex items-center gap-2.5 border-t border-line/6 px-2.5 pt-4">
          <span
            aria-hidden
            className="grid size-[34px] shrink-0 place-items-center rounded-full bg-primary text-meta font-semibold text-primary-foreground"
          >
            {account("userInitials")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-ui font-medium text-foreground">{account("user")}</p>
            <p className="mt-1 text-caption text-muted-foreground">{t("roles.owner")}</p>
          </div>
          {/* TODO(backend): end the session first. For now it only goes back to /sign-in. */}
          <Link
            href={routes.signIn}
            aria-label={t("nav.signOut")}
            title={t("nav.signOut")}
            className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-line/6 hover:text-foreground"
          >
            {/* The arrow points out of the door, so it follows the reading direction */}
            <LogOut className="size-[18px] rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

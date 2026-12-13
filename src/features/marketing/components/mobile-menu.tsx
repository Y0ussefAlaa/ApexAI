"use client";

/**
 * Mobile menu (client component): the ☰ button and the full-screen panel
 * with nav links, language + theme switches and Sign in. Hidden on desktop (lg).
 */
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { mainNav, routes } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("Nav");
  const common = useTranslations("Common");
  const close = () => setOpen(false);

  // While open: Escape closes it, the page behind doesn't scroll,
  // and it closes itself if the screen becomes desktop-wide.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("closeMenu") : t("openMenu")}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-lg text-foreground hover:bg-line/6"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[73px] bottom-0 z-40 overflow-y-auto bg-background px-5 py-6"
        >
          <nav aria-label={t("primary")} className="flex flex-col">
            {mainNav.map((item) => (
              <Link
                key={item.key}
                href={{ pathname: routes.home, hash: item.hash }}
                onClick={close}
                className="border-b border-line/6 py-4 text-body-lg text-foreground"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <LanguageSwitcher />
              <ThemeSwitcher />
            </div>
            <Link
              href={routes.signIn}
              onClick={close}
              className={cn(buttonVariants({ variant: "secondary" }), "w-full")}
            >
              {common("signIn")}
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

"use client";

/**
 * <MobileNav> — the ☰ button of the app on phones and tablets, and the menu it opens
 * (client component). The menu shows the same sidebar as desktop, passed in as children.
 *
 * The menu is a native <dialog> opened with showModal(), so the browser does the hard parts:
 * keyboard focus stays inside it, Escape closes it, and the page behind can't be clicked.
 * `m-0` puts it on the start side: left in English, right in Arabic.
 */
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { usePathname } from "@/i18n/navigation";

export function MobileNav({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const t = useTranslations("Nav");
  const app = useTranslations("App.nav");

  // Close after moving to another page (a link in the menu, or the back button)
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  // Close if the screen becomes desktop-wide: the sidebar is always visible there
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && dialog.current?.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t("openMenu")}
        onClick={() => dialog.current?.showModal()}
        className="grid size-10 place-items-center rounded-lg text-foreground hover:bg-line/6"
      >
        <Menu className="size-6" aria-hidden />
      </button>

      <dialog
        ref={dialog}
        aria-label={app("menu")}
        // Clicking the dimmed page outside the panel, or any link inside it, closes the menu
        onClick={(event) => {
          const target = event.target as Element;
          if (target === event.currentTarget || target.closest("a")) dialog.current?.close();
        }}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] border-e border-line/8 bg-surface-sunken text-foreground backdrop:bg-background/70"
      >
        {/* First in the menu, so it gets the keyboard focus when the menu opens */}
        <button
          type="button"
          aria-label={t("closeMenu")}
          onClick={() => dialog.current?.close()}
          className="absolute end-3 top-4 z-10 grid size-10 place-items-center rounded-lg text-foreground hover:bg-line/6"
        >
          <X className="size-6" aria-hidden />
        </button>
        {children}
      </dialog>
    </>
  );
}

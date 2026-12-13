"use client";

/**
 * Theme dropdown (client component) for page headers, where a three-button switch
 * doesn't fit: one icon button (sun in light mode, moon in dark) that opens
 * Light / Dark / System. Used by the site header and the sign in / sign up pages.
 * Keyboard: Escape closes, ↑ ↓ move between options. Menus and the sidebar use <ThemeSwitcher>.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Check, Moon, Sun } from "lucide-react";
import { applyPreference, DEFAULT_THEME_PREFERENCE, readPreference, subscribeToPreference } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { themeOptions } from "./theme-options";

export function ThemeMenu({ className }: { className?: string }) {
  const t = useTranslations("ThemeSwitcher");
  const preference = useSyncExternalStore(subscribeToPreference, readPreference, () => DEFAULT_THEME_PREFERENCE);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // While open: the current choice gets focus, a click outside closes the menu.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return close();
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = [...(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])];
    const index = items.indexOf(document.activeElement as HTMLElement);
    const next = (index + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={t("label")}
        title={t("label")}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="grid size-9 place-items-center rounded-lg border border-line/12 text-muted-foreground transition-colors hover:text-foreground"
      >
        <Moon aria-hidden className="size-[18px] light:hidden" />
        <Sun aria-hidden className="hidden size-[18px] light:block" />
      </button>

      {open ? (
        <div
          ref={menuRef}
          role="menu"
          aria-label={t("label")}
          onKeyDown={onMenuKeyDown}
          className="absolute end-0 top-full z-50 mt-2 flex w-44 flex-col gap-0.5 rounded-xl border border-line/10 bg-popover p-1 shadow-lg shadow-black/20"
        >
          {themeOptions.map(({ value, icon: Icon, check }) => (
            <button
              key={value}
              type="button"
              role="menuitemradio"
              aria-checked={preference === value}
              onClick={() => {
                applyPreference(value);
                close();
              }}
              className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-start text-ui text-foreground-secondary outline-none transition-colors hover:bg-line/6 focus-visible:bg-line/6"
            >
              <Icon aria-hidden className="size-4 text-muted-foreground" />
              <span className="flex-1">{t(value)}</span>
              <Check aria-hidden className={cn("invisible size-4 text-brand", check)} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

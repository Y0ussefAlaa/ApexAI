"use client";

/**
 * Light | Dark | System switch (client component), three icon buttons in a row,
 * styled like the EN | AR switch. Used in the mobile menu and the app sidebar
 * (page headers use the smaller <ThemeMenu>). "System" follows the device.
 */
import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { applyPreference, DEFAULT_THEME_PREFERENCE, readPreference, subscribeToPreference } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { themeOptions } from "./theme-options";

export function ThemeSwitcher({ className }: { className?: string }) {
  const t = useTranslations("ThemeSwitcher");
  const preference = useSyncExternalStore(subscribeToPreference, readPreference, () => DEFAULT_THEME_PREFERENCE);

  return (
    <div
      role="radiogroup"
      aria-label={t("label")}
      className={cn("flex items-center gap-0.5 rounded-lg border border-line/12 p-[3px]", className)}
    >
      {themeOptions.map(({ value, icon: Icon, chosen }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={preference === value}
          aria-label={t(value)}
          title={t(value)}
          onClick={() => applyPreference(value)}
          className={cn(
            "grid h-7 w-[34px] place-items-center rounded-[7px] text-muted-foreground transition-colors hover:text-foreground",
            chosen,
          )}
        >
          <Icon aria-hidden className="size-4" />
        </button>
      ))}
    </div>
  );
}

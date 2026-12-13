/**
 * The three theme choices with their icons and classes, shared by <ThemeSwitcher>
 * (segmented, in menus and the sidebar) and <ThemeMenu> (dropdown, in page headers).
 * `chosen` styles the visitor's current choice through the `pref-*` variants
 * (globals.css), so it is right from the first paint, before React runs.
 * Class names are written out in full on purpose (Tailwind only sees complete names).
 */
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import type { ThemePreference } from "@/lib/theme";

export const themeOptions: { value: ThemePreference; icon: LucideIcon; chosen: string; check: string }[] = [
  {
    value: "light",
    icon: Sun,
    chosen: "pref-light:bg-foreground pref-light:text-background!",
    check: "pref-light:visible",
  },
  {
    value: "dark",
    icon: Moon,
    chosen: "pref-dark:bg-foreground pref-dark:text-background!",
    check: "pref-dark:visible",
  },
  {
    value: "system",
    icon: Monitor,
    chosen: "pref-system:bg-foreground pref-system:text-background!",
    check: "pref-system:visible",
  },
];

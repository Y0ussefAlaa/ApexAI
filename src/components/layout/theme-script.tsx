"use client";

/**
 * <ThemeScript> — goes in the root layout's <head>, on every page.
 * 1. On a full page load, the inline script applies the saved light / dark / system
 *    choice while the HTML is parsed, before the first paint (no flash). See lib/theme.ts.
 *    It is `text/javascript` in the server HTML and `text/plain` on the client,
 *    so React doesn't warn about rendering a <script> (pattern from the Next.js docs:
 *    "Preventing flash before hydration").
 * 2. In development, React's Strict Mode remount resets <html> and drops what the
 *    script set; the layout effect puts it back before paint (in production it changes nothing).
 * 3. Afterwards, "system" follows the device live, and other tabs stay in sync.
 */
import { useEffect, useLayoutEffect } from "react";
import { applyPreference, readSavedPreference, themeScript, watchTheme } from "@/lib/theme";

export function ThemeScript() {
  useLayoutEffect(() => {
    applyPreference(readSavedPreference(), { save: false });
  }, []);

  useEffect(() => watchTheme(), []);

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeScript }}
    />
  );
}

/**
 * Light / dark / system theme helpers.
 *
 * The visitor picks a *preference*: "light", "dark" or "system" (follow the device).
 * Dark is the default (the design). Two attributes on <html> carry it:
 * - data-theme-preference="light|dark|system" — what was picked (the switch reads it)
 * - data-theme="light" — the page is showing light mode (switches the tokens in globals.css)
 *
 * The choice is saved in localStorage. `themeScript` (inlined in <head> by
 * components/layout/theme-script.tsx) applies it before the first paint, so there is
 * no flash; `watchTheme` keeps "system" in step with the device afterwards.
 */

export type Theme = "dark" | "light";
export type ThemePreference = Theme | "system";

export const themePreferences = ["light", "dark", "system"] as const satisfies readonly ThemePreference[];
export const DEFAULT_THEME_PREFERENCE: ThemePreference = "dark";
export const THEME_STORAGE_KEY = "apex-theme";

const LIGHT_QUERY = "(prefers-color-scheme: light)";

/** Runs in <head> while the HTML is parsed. Keep it tiny and plain ES5. */
export const themeScript = `(function(){try{var d=document.documentElement,p=localStorage.getItem("${THEME_STORAGE_KEY}");if(p!=="light"&&p!=="system")p="${DEFAULT_THEME_PREFERENCE}";d.setAttribute("data-theme-preference",p);if(p==="light"||(p==="system"&&matchMedia("${LIGHT_QUERY}").matches))d.setAttribute("data-theme","light")}catch(e){}})()`;

const isPreference = (value: unknown): value is ThemePreference =>
  themePreferences.includes(value as ThemePreference);

/** The preference shown on the page right now (browser only). */
export function readPreference(): ThemePreference {
  const value = document.documentElement.dataset.themePreference;
  return isPreference(value) ? value : DEFAULT_THEME_PREFERENCE;
}

/** The preference the visitor saved, or the default (browser only). */
export function readSavedPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return isPreference(value) ? value : DEFAULT_THEME_PREFERENCE;
  } catch {
    return DEFAULT_THEME_PREFERENCE;
  }
}

function resolveTheme(preference: ThemePreference): Theme {
  if (preference !== "system") return preference;
  return window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark";
}

/** Show a preference and remember it (browser only). */
export function applyPreference(preference: ThemePreference, { save = true } = {}) {
  const root = document.documentElement;
  root.dataset.themePreference = preference;
  if (resolveTheme(preference) === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
  if (!save) return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // storage blocked (private mode): the theme still changes for this visit
  }
}

/** Calls `onChange` whenever the preference on <html> changes (for useSyncExternalStore). */
export function subscribeToPreference(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-preference"] });
  return () => observer.disconnect();
}

/**
 * Keeps the page in step after load: "system" follows the device when it switches
 * light/dark, and a choice made in another tab shows here too. Returns a cleanup.
 */
export function watchTheme() {
  const media = window.matchMedia(LIGHT_QUERY);
  const onDeviceChange = () => {
    if (readPreference() === "system") applyPreference("system", { save: false });
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) applyPreference(readSavedPreference(), { save: false });
  };
  media.addEventListener("change", onDeviceChange);
  window.addEventListener("storage", onStorage);
  return () => {
    media.removeEventListener("change", onDeviceChange);
    window.removeEventListener("storage", onStorage);
  };
}

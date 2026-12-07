/**
 * Type-safe translations: t("Hero.title") autocompletes and typos fail the build.
 * The keys come from messages/en.json.
 */
import type { routing } from "@/i18n/routing";
import type messages from "../../messages/en.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}

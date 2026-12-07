/**
 * <SignUpShowcase> — the brand panel next to the sign up form:
 * "From Spreadsheets to Next Steps." and the four steps of how Apex works
 * (same texts as the landing's How it works section).
 */
import { useTranslations } from "next-intl";
import { DisplayHeading } from "@/components/layout/display-heading";
import { Eyebrow } from "@/components/layout/eyebrow";
import { cn } from "@/lib/utils";

const stepKeys = ["connect", "understand", "discover", "act"] as const;

export function SignUpShowcase() {
  const t = useTranslations("HowItWorks");

  return (
    <>
      <div className="flex flex-col gap-5">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <DisplayHeading size="form">{t("title")}</DisplayHeading>
      </div>

      <ol className="flex flex-col border-b border-line/8">
        {stepKeys.map((key, index) => (
          <li key={key} className="flex items-start gap-6 border-t border-line/8 py-5">
            {/* The first step is highlighted: it's what the new account starts with */}
            <span
              aria-hidden
              className={cn(
                "w-12 shrink-0 font-display text-number leading-none font-semibold",
                index === 0 ? "text-brand-soft" : "text-foreground-subtle",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-title font-semibold text-foreground">{t(`steps.${key}.title`)}</h3>
              <p className="text-body text-muted-foreground">{t(`steps.${key}.body`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

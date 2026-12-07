/**
 * <SignUpForm> — the /sign-up form: Google, name, business name, work email,
 * password, and agreeing to the terms.
 * Server component; only <AuthForm> and <PasswordInput> run in the browser.
 */
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { routes } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { AuthForm } from "./auth-form";
import { AuthFormHeader, Field, GoogleButton, OrDivider } from "./form-parts";

const linkClass = "text-brand-soft transition-colors hover:text-brand-foreground";

export function SignUpForm({ className }: { className?: string }) {
  const t = useTranslations("Auth");

  return (
    <AuthForm className={cn("max-w-[27.5rem]", className)}>
      <AuthFormHeader eyebrow={t("signUp.eyebrow")} title={t("signUp.title")} subtitle={t("signUp.subtitle")} />

      <GoogleButton label={t("signUp.google")} />
      <OrDivider label={t("orWithEmail")} />

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3.5">
        <Field id="name" label={t("signUp.name")}>
          <Input id="name" name="name" autoComplete="name" required placeholder={t("signUp.namePlaceholder")} />
        </Field>
        <Field id="business" label={t("signUp.business")}>
          <Input id="business" name="business" autoComplete="organization" required placeholder={t("signUp.businessPlaceholder")} />
        </Field>
      </div>

      <Field id="email" label={t("signUp.email")}>
        <Input id="email" name="email" type="email" autoComplete="email" required dir="ltr" className="rtl:text-end" placeholder={t("emailPlaceholder")} />
      </Field>

      <Field id="password" label={t("password")} hint={{ id: "password-hint", text: t("signUp.passwordHint") }}>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          aria-describedby="password-hint"
          placeholder={t("signUp.passwordPlaceholder")}
          showLabel={t("showPassword")}
          hideLabel={t("hidePassword")}
        />
      </Field>

      <label className="flex cursor-pointer items-start gap-2.5 text-ui leading-normal text-foreground-nav">
        <input type="checkbox" name="terms" required className="mt-0.5 size-[18px] shrink-0 accent-primary" />
        <span>
          {t.rich("signUp.terms", {
            terms: (chunks) => (
              <Link href={routes.terms} className={linkClass}>
                {chunks}
              </Link>
            ),
            privacy: (chunks) => (
              <Link href={routes.privacy} className={linkClass}>
                {chunks}
              </Link>
            ),
          })}
        </span>
      </label>

      <button type="submit" className={cn(buttonVariants(), "w-full")}>
        {t("signUp.submit")}
        <ArrowRight className="rtl:rotate-180" aria-hidden />
      </button>

      <p className="text-center text-ui text-muted-foreground">
        {t("signUp.haveAccount")}{" "}
        <Link href={routes.signIn} className={cn(linkClass, "font-medium")}>
          {t("signUp.signInLink")}
        </Link>
      </p>
    </AuthForm>
  );
}

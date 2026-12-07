/**
 * <SignInForm> — the /sign-in form: Google, email, password, "keep me signed in".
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

export function SignInForm({ className }: { className?: string }) {
  const t = useTranslations("Auth");

  return (
    <AuthForm className={cn("max-w-[25rem]", className)}>
      <AuthFormHeader eyebrow={t("signIn.eyebrow")} title={t("signIn.title")} subtitle={t("signIn.subtitle")} />

      <GoogleButton label={t("signIn.google")} />
      <OrDivider label={t("orWithEmail")} />

      <Field id="email" label={t("email")}>
        <Input id="email" name="email" type="email" autoComplete="email" required dir="ltr" className="rtl:text-end" placeholder={t("emailPlaceholder")} />
      </Field>

      <Field
        id="password"
        label={t("password")}
        action={
          <Link href={routes.forgotPassword} className="text-ui text-brand-soft transition-colors hover:text-brand-foreground">
            {t("signIn.forgotPassword")}
          </Link>
        }
      >
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          placeholder={t("signIn.passwordPlaceholder")}
          showLabel={t("showPassword")}
          hideLabel={t("hidePassword")}
        />
      </Field>

      <label className="flex cursor-pointer items-center gap-2.5 text-ui text-foreground-nav">
        <input type="checkbox" name="remember" className="size-[18px] shrink-0 accent-primary" />
        {t("signIn.remember")}
      </label>

      <button type="submit" className={cn(buttonVariants(), "w-full")}>
        {t("signIn.submit")}
        <ArrowRight className="rtl:rotate-180" aria-hidden />
      </button>

      <p className="text-center text-ui text-muted-foreground">
        {t("signIn.noAccount")}{" "}
        <Link href={routes.signUp} className="font-medium text-brand-soft transition-colors hover:text-brand-foreground">
          {t("signIn.createAccount")}
        </Link>
      </p>
    </AuthForm>
  );
}

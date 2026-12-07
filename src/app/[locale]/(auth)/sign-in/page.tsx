/**
 * /sign-in — the form on the start side, a sample answer from Apex in the brand panel.
 */
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignInForm } from "@/features/auth/components/sign-in-form";
import { SignInShowcase } from "@/features/auth/components/sign-in-showcase";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.signIn");
  return { title: t("metaTitle") }; // becomes "Sign in · Apex"
}

export default function SignInPage() {
  return (
    <AuthShell panel={<SignInShowcase />}>
      <SignInForm />
    </AuthShell>
  );
}

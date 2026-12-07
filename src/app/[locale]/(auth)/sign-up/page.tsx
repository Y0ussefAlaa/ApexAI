/**
 * /sign-up — the form on the start side, the four "How Apex works" steps in the brand panel.
 */
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthShell } from "@/features/auth/components/auth-shell";
import { SignUpForm } from "@/features/auth/components/sign-up-form";
import { SignUpShowcase } from "@/features/auth/components/sign-up-showcase";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Auth.signUp");
  return { title: t("metaTitle") }; // becomes "Create your account · Apex"
}

export default function SignUpPage() {
  return (
    <AuthShell panel={<SignUpShowcase />} glow="bottom">
      <SignUpForm />
    </AuthShell>
  );
}

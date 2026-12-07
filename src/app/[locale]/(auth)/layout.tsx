/**
 * Shell of the account pages (sign in, sign up): no site header or footer,
 * just a "Skip to content" link. The two-column frame is <AuthShell>,
 * because each page puts something different in the brand panel.
 */
import { SkipLink } from "@/components/layout/skip-link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      {children}
    </>
  );
}

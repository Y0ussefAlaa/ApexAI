/**
 * Shell of the logged-in app (overview, chat, insights…): "Skip to content" + <AppShell>
 * (sidebar on desktop, top bar + menu on phones).
 *
 * TODO(backend): nothing checks the session yet, so anyone can open these pages.
 * When login exists, check it here (or in proxy.ts) and send visitors who aren't
 * signed in to /sign-in. See docs/roadmap.md, Phase 2.
 */
import type { Metadata } from "next";
import { SkipLink } from "@/components/layout/skip-link";
import { AppShell } from "@/features/app-shell/components/app-shell";

// Private pages: keep them out of search results
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <AppShell>{children}</AppShell>
    </>
  );
}

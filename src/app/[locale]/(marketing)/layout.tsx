import { SkipLink } from "@/components/layout/skip-link";
import { SiteFooter } from "@/features/marketing/components/site-footer";
import { SiteHeader } from "@/features/marketing/components/site-header";

// Everything public (landing, about, privacy…) shares this header and footer.
// The logged-in app has its own group and layout: app/[locale]/(app)/layout.tsx
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    // overflow-x-clip: the hero glow is wider than the screen; this stops sideways scrolling
    <div className="overflow-x-clip">
      <SkipLink />
      <SiteHeader />
      {/* The 1280px content column */}
      <main id="main" className="mx-auto max-w-[80rem]">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
